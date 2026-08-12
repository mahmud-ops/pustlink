import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

export const config = {
  database_url: process.env.DATABASE_URL,
  port: parseInt(process.env.PORT || "5000", 10),
};