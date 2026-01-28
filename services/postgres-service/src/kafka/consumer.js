import { Kafka } from "kafkajs";
import { pool } from "../db/postgres.js";
import { env } from "../config/env.js";
import { TOPICS } from "./topics.js";

const kafka = new Kafka({
  clientId: "postgres-service",
  brokers: env.kafkaBrokers
});

const consumer = kafka.consumer({ groupId: "postgres-group" });

export async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPICS.ORDER_CREATED });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const order = JSON.parse(message.value.toString());

      await pool.query(
        "INSERT INTO orders (id, product, quantity, created_at) VALUES ($1,$2,$3,$4)",
        [order.id, order.product, order.quantity, order.createdAt]
      );

      console.log("📊 Order saved in PostgreSQL:", order.id);
    }
  });
}