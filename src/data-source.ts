import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Task } from "./entities/Task";
import pkg from "pg";

dotenv.config({ quiet: true });

const { Client } = pkg;

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASS,
  DB_NAME,
} = process.env;

// Function to create database if it doesn’t exist
async function ensureDatabaseExists() {
  const defaultClient = new Client({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASS,
    database: "postgres", // connect to default DB first
  });

  await defaultClient.connect();

  const res = await defaultClient.query(
    `SELECT 1 FROM pg_database WHERE datname = $1`,
    [DB_NAME]
  );

  if (res.rowCount === 0) {
    console.log(`Database "${DB_NAME}" not found. Creating...`);
    await defaultClient.query(`CREATE DATABASE "${DB_NAME}"`);
    console.log(`Database "${DB_NAME}" created successfully.`);
  } else {
    console.log(`Database "${DB_NAME}" already exists.`);
  }

  await defaultClient.end();
}

// Initialize main data source
export const AppDataSource = new DataSource({
  type: "postgres",
  host: DB_HOST,
  port: Number(DB_PORT),
  username: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
  synchronize: true,
  entities: [Task],
  logging: false,
});

// Export an initializer function
export async function initializeDatabase() {
  await ensureDatabaseExists();

  await AppDataSource.initialize()
    .then(() => console.log("connected to database successfully"))
    .catch((err) => console.error("TypeORM connection error:", err));
}
