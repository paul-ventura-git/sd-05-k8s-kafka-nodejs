export const env = {
  kafkaBrokers: process.env.KAFKA_BROKERS?.split(",") || ["kafka:9092"],
  mysql: {
    host: process.env.MYSQL_HOST || "mysql-b",
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "password",
    database: process.env.MYSQL_DB || "orders_db"
  }
};