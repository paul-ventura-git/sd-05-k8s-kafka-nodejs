import mysql from "mysql2/promise";
import { env } from "../config/env.js";

export const db = await mysql.createPool(env.mysql);