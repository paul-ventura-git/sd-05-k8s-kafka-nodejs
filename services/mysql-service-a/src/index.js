import { startConsumer } from "./kafka/consumer.js";

startConsumer()
  .then(() => console.log("🚀 MySQL Service A running"))
  .catch(console.error);