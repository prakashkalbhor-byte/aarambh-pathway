// Shared, runtime-free domain types. Safe to import from client or server code
// (types are erased at build time, so nothing pulls the Mongo driver into the
// browser bundle).

export type Risk = "Low" | "Medium" | "High";

export interface Vendor {
  vendorId: string;
  name: string;
  category: string;
  stage: string;
  age: string;
  risk: Risk;
}

export type POStatus = "Open" | "Partial" | "Delivered" | "In Transit" | "Completed";

export interface PurchaseOrder {
  no: string;
  date: string;
  buyer: string;
  amount: number; // minor-unit-free INR (e.g. 285400), formatted in the UI
  status: POStatus;
}

export interface Invoice {
  inv: string;
  vendor: string;
  po: string;
  grn: string;
  amount: number;
  tds: number;
  match: string;
  due: string;
}

export interface PaymentLedgerEntry {
  inv: string;
  utr: string;
  date: string;
  amount: number;
  tds: number;
}

export type CheckStatus = "Pass" | "Warn" | "Expiring" | "Fail";

export interface ComplianceCheck {
  name: string;
  status: CheckStatus;
  detail: string;
}
