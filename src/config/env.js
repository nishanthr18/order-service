import dotenv from "dotenv";

dotenv.config();

export const env = {
    DB_CONNECTION_STRING: process.env.DB_CONNECTION_STRING,
    PORT: process.env.PORT
}