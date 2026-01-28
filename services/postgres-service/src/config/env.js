export const env = {
  kafkaBrokers: process.env.KAFKA_BROKERS?.split(",") || ["kafka:9092"],
  postgres: {
    host: process.env.POSTGRES_HOST || "postgres",
    user: process.env.POSTGRES_USER || "postgres",
    password: process.env.POSTGRES_PASSWORD || "password",
    database: process.env.POSTGRES_DB || "orders_db"
  }
};