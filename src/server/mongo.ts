// MongoDB connection singleton. Server-only: this module is imported exclusively
// by server-function handlers (src/server/functions.ts) and the seed script, so
// the native driver never reaches the client bundle.
//
// Configuration comes from the environment:
//   MONGODB_URI  - Atlas SRV connection string (required)
//   MONGODB_DB   - database name (default: "aarambh")
import { MongoClient, type Db } from "mongodb";

const dbName = process.env.MONGODB_DB ?? "aarambh";

// Reuse a single client across HMR reloads / warm serverless invocations by
// stashing the connect() promise on globalThis.
const globalForMongo = globalThis as typeof globalThis & {
  __aarambhMongo?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Copy .env.example to .env and add your MongoDB Atlas connection string (see ATLAS_SETUP.md).",
    );
  }
  if (!globalForMongo.__aarambhMongo) {
    globalForMongo.__aarambhMongo = new MongoClient(uri).connect();
  }
  return globalForMongo.__aarambhMongo;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}

/** Collection names, kept in one place so the seed script and repositories agree. */
export const COLLECTIONS = {
  vendors: "vendors",
  purchaseOrders: "purchaseOrders",
  invoices: "invoices",
  paymentLedger: "paymentLedger",
  complianceChecks: "complianceChecks",
} as const;
