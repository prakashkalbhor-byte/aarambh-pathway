// Data-access layer. Each function returns plain, serializable documents (Mongo's
// _id is projected out) so the results can cross the server-function RPC boundary
// unchanged. Server-only — imported by src/server/functions.ts.
import { getDb, COLLECTIONS } from "./mongo";
import type {
  Vendor,
  PurchaseOrder,
  Invoice,
  PaymentLedgerEntry,
  ComplianceCheck,
} from "@/lib/types";

const noId = { projection: { _id: 0 } } as const;

export async function listVendors(): Promise<Vendor[]> {
  const db = await getDb();
  return db.collection<Vendor>(COLLECTIONS.vendors).find({}, noId).sort({ vendorId: -1 }).toArray();
}

export async function listPurchaseOrders(): Promise<PurchaseOrder[]> {
  const db = await getDb();
  return db
    .collection<PurchaseOrder>(COLLECTIONS.purchaseOrders)
    .find({}, noId)
    .sort({ no: -1 })
    .toArray();
}

export async function listInvoices(): Promise<Invoice[]> {
  const db = await getDb();
  return db.collection<Invoice>(COLLECTIONS.invoices).find({}, noId).sort({ inv: -1 }).toArray();
}

export async function listPaymentLedger(): Promise<PaymentLedgerEntry[]> {
  const db = await getDb();
  return db
    .collection<PaymentLedgerEntry>(COLLECTIONS.paymentLedger)
    .find({}, noId)
    .sort({ inv: -1 })
    .toArray();
}

export async function listComplianceChecks(): Promise<ComplianceCheck[]> {
  const db = await getDb();
  return db.collection<ComplianceCheck>(COLLECTIONS.complianceChecks).find({}, noId).toArray();
}
