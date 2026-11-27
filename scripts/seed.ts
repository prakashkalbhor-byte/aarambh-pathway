// Seeds the Aarambh database with the data the app previously hard-coded.
// Idempotent: each run replaces the contents of every collection.
//
// Usage (reads MONGODB_URI / MONGODB_DB from .env, which Bun loads automatically):
//   bun run seed
import { getDb, COLLECTIONS } from "../src/server/mongo";
import type {
  Vendor,
  PurchaseOrder,
  Invoice,
  PaymentLedgerEntry,
  ComplianceCheck,
} from "../src/lib/types";

const vendors: Vendor[] = [
  {
    vendorId: "VND-2026-0511",
    name: "Akshara Polymers LLP",
    category: "Polymers · Tier 3",
    stage: "Compliance review",
    age: "2h",
    risk: "Low",
  },
  {
    vendorId: "VND-2026-0510",
    name: "Konkan Logistics Co.",
    category: "Inbound logistics",
    stage: "Finance review",
    age: "5h",
    risk: "Medium",
  },
  {
    vendorId: "VND-2026-0509",
    name: "Sharad Electricals",
    category: "Spares · Tier 2",
    stage: "Procurement signoff",
    age: "1d",
    risk: "Low",
  },
  {
    vendorId: "VND-2026-0508",
    name: "Bharat Forge Components",
    category: "Mechanical · Tier 1",
    stage: "Compliance review",
    age: "1d",
    risk: "High",
  },
  {
    vendorId: "VND-2026-0507",
    name: "Vega Office Supplies",
    category: "Indirect spend",
    stage: "Documents pending",
    age: "2d",
    risk: "Low",
  },
  {
    vendorId: "VND-2026-0506",
    name: "Coastal Chemicals Pvt Ltd",
    category: "Chemicals · Tier 2",
    stage: "Finance review",
    age: "3d",
    risk: "Medium",
  },
];

const purchaseOrders: PurchaseOrder[] = [
  {
    no: "PO-26-04881",
    date: "08 May 2026",
    buyer: "Aarambh — Plant 2",
    amount: 285400,
    status: "Open",
  },
  {
    no: "PO-26-04863",
    date: "06 May 2026",
    buyer: "Aarambh — Plant 1",
    amount: 1124000,
    status: "Partial",
  },
  {
    no: "PO-26-04812",
    date: "02 May 2026",
    buyer: "Aarambh — Plant 2",
    amount: 67800,
    status: "Delivered",
  },
  {
    no: "PO-26-04790",
    date: "29 Apr 2026",
    buyer: "Aarambh — R&D",
    amount: 412300,
    status: "In Transit",
  },
  {
    no: "PO-26-04754",
    date: "24 Apr 2026",
    buyer: "Aarambh — Plant 1",
    amount: 89400,
    status: "Completed",
  },
];

const invoices: Invoice[] = [
  {
    inv: "INV/26-27/0102",
    vendor: "Tirupati Industrial",
    po: "PO-26-04881",
    grn: "GRN-26-1188",
    amount: 285400,
    tds: 5824,
    match: "3-way ✓",
    due: "Net 45 · 22 Jun",
  },
  {
    inv: "INV/26-27/0101",
    vendor: "Bharat Forge Components",
    po: "PO-26-04866",
    grn: "GRN-26-1187",
    amount: 698200,
    tds: 14250,
    match: "Qty mismatch",
    due: "On hold",
  },
  {
    inv: "INV/26-27/0099",
    vendor: "Konkan Logistics",
    po: "PO-26-04858",
    grn: "GRN-26-1185",
    amount: 112800,
    tds: 2302,
    match: "3-way ✓",
    due: "Net 30 · 04 Jun",
  },
  {
    inv: "INV/26-27/0098",
    vendor: "Sharad Electricals",
    po: "PO-26-04854",
    grn: "—",
    amount: 47500,
    tds: 969,
    match: "GRN missing",
    due: "Blocked",
  },
  {
    inv: "INV/26-27/0097",
    vendor: "Akshara Polymers",
    po: "PO-26-04852",
    grn: "GRN-26-1184",
    amount: 346100,
    tds: 7063,
    match: "3-way ✓",
    due: "Net 45 · 19 Jun",
  },
];

const paymentLedger: PaymentLedgerEntry[] = [
  { inv: "INV/26-27/0091", utr: "SBIN0026781452", date: "28 Apr 2026", amount: 476476, tds: 9724 },
  { inv: "INV/26-27/0088", utr: "SBIN0026655912", date: "22 Apr 2026", amount: 306250, tds: 6250 },
  { inv: "INV/26-27/0079", utr: "SBIN0026581200", date: "16 Apr 2026", amount: 183652, tds: 3748 },
  { inv: "INV/26-27/0072", utr: "SBIN0026494037", date: "10 Apr 2026", amount: 612304, tds: 12496 },
];

const complianceChecks: ComplianceCheck[] = [
  {
    name: "GSTIN active (GSTN)",
    status: "Pass",
    detail: "27ABCFT1234R1ZP · Active · filed up to Apr 2026",
  },
  {
    name: "PAN ↔ Legal name match",
    status: "Pass",
    detail: "PAN ABCFT1234R matches 'Tirupati Industrial Pvt Ltd'",
  },
  {
    name: "MSME / Udyam certificate",
    status: "Pass",
    detail: "UDYAM-MH-24-0089123 · valid till 2029",
  },
  { name: "MCA21 entity status", status: "Pass", detail: "CIN U28910MH2012PTC233412 · Active" },
  { name: "Bank account penny-drop", status: "Pass", detail: "HDFC0000234 · holder name matched" },
  {
    name: "OFAC / sanctions screening",
    status: "Pass",
    detail: "No matches across 14 sanctions lists",
  },
  {
    name: "EPF / ESIC compliance",
    status: "Warn",
    detail: "Last ECR filing delayed by 6 days — request explanation",
  },
  {
    name: "ISO 9001 certificate",
    status: "Expiring",
    detail: "Valid till 12 Aug 2026 — request renewal upload",
  },
];

async function replaceAll<T extends Record<string, unknown>>(name: string, docs: T[]) {
  const db = await getDb();
  const col = db.collection(name);
  await col.deleteMany({});
  await col.insertMany(docs);
  console.log(`  ${name}: ${docs.length} documents`);
}

async function main() {
  console.log("Seeding Aarambh database…");
  await replaceAll(COLLECTIONS.vendors, vendors);
  await replaceAll(COLLECTIONS.purchaseOrders, purchaseOrders);
  await replaceAll(COLLECTIONS.invoices, invoices);
  await replaceAll(COLLECTIONS.paymentLedger, paymentLedger);
  await replaceAll(COLLECTIONS.complianceChecks, complianceChecks);

  // Unique indexes on natural keys (idempotent to create).
  const db = await getDb();
  await db.collection(COLLECTIONS.vendors).createIndex({ vendorId: 1 }, { unique: true });
  await db.collection(COLLECTIONS.purchaseOrders).createIndex({ no: 1 }, { unique: true });
  await db.collection(COLLECTIONS.invoices).createIndex({ inv: 1 }, { unique: true });
  await db.collection(COLLECTIONS.paymentLedger).createIndex({ inv: 1 }, { unique: true });
  await db.collection(COLLECTIONS.complianceChecks).createIndex({ name: 1 }, { unique: true });

  console.log("Done.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
