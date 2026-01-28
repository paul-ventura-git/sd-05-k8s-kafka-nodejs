import express from "express";
import { producer } from "../kafka/producer.js";
import { TOPICS } from "../kafka/topics.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const order = {
    id: Date.now(),
    product: req.body.product,
    quantity: req.body.quantity,
    createdAt: new Date().toISOString()
  };

  await producer.send({
    topic: TOPICS.ORDER_CREATED,
    messages: [{ value: JSON.stringify(order) }]
  });

  res.status(201).json({
    message: "Order created and sent to Kafka",
    order
  });
});

export default router;