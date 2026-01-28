import { startConsumer } from "./kafka/consumer.js";

startConsumer()
  .then(() => console.log("🚀 PostgreSQL Service running"))
  .catch(console.error);