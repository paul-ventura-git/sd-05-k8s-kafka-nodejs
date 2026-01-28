export const env = {
  port: process.env.PORT || 3000,
  kafkaBrokers: process.env.KAFKA_BROKERS?.split(",") || ["kafka:9092"]
};