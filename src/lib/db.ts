import "server-only";
import { MongoClient } from "mongodb";
import { env } from "./env";

// Hot reload re-runs this module, so the client is kept on globalThis
// to avoid opening a new pool on every save.
const cache = globalThis as unknown as { mongoClient?: MongoClient };

export const mongoClient =
  cache.mongoClient ?? new MongoClient(env.mongoUri, { maxPoolSize: 10 });

if (process.env.NODE_ENV !== "production") cache.mongoClient = mongoClient;

export const db = mongoClient.db(env.dbName);
