import express from "express";
import ordersRoutes from "./routes/orders.routes.js";
import { connectProducer } from "./kafka/producer.js";
import { env } from "./config/env.js";

const app = express();
app.use(express.json());

app.use("/orders", ordersRoutes);

async function start() {
  await connectProducer();
  app.listen(env.port, () =>
    console.log(`🚀 Orders service running on port ${env.port}`)
  );
}

start();