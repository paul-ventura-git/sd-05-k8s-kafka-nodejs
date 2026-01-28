import { startConsumer } from "./kafka/consumer.js";

startConsumer()
  .then(() => console.log("🚀 MySQL Service B running"))
  .catch(console.error);