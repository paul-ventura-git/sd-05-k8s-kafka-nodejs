import { Kafka } from "kafkajs";
import { env } from "../config/env.js";

const kafka = new Kafka({
  clientId: "orders-service",
  brokers: env.kafkaBrokers
});

export const producer = kafka.producer();

export async function connectProducer() {
  await producer.connect();
  console.log("✅ Orders producer connected to Kafka");
}