import "server-only";

import { MongoClient, type Db } from "mongodb";

// One client per server process (and across dev hot reloads); a failed connect is retried on the next call.
const cache = globalThis as typeof globalThis & { mongoClient?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  cache.mongoClient ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5_000 })
    .connect()
    .catch((error) => {
      cache.mongoClient = undefined;
      throw error;
    });
  return (await cache.mongoClient).db(process.env.MONGODB_DB);
}
