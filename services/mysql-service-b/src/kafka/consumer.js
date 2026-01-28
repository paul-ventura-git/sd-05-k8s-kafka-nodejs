import { Kafka } from "kafkajs";
import { db } from "../db/mysql.js";
import { env } from "../config/env.js";
import { TOPICS } from "./topics.js";

const kafka = new Kafka({
  clientId: "mysql-service-b",
  brokers: env.kafkaBrokers
});

const consumer = kafka.consumer({ groupId: "mysql-b-group" });

export async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPICS.ORDER_CREATED });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const order = JSON.parse(message.value.toString());

      await db.query(
        "INSERT INTO orders (id, product, quantity, created_at) VALUES (?, ?, ?, ?)",
        [order.id, order.product, order.quantity, order.createdAt]
      );

      console.log("📦 Order saved in MySQL B:", order.id);
    }
  });
}