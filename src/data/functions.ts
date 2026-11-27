// Server functions: the client-callable RPC surface over the data layer. These
// are imported directly by route components, so this file must NOT live under
// src/server/** (TanStack Start's import-protection blocks client imports from
// there). The actual Mongo access lives in src/server/* and is only reached
// through the .handler() bodies below, which the compiler extracts into a
// server-only bundle — so the driver never ships to the browser.
import { createServerFn } from "@tanstack/react-start";

import {
  listVendors,
  listPurchaseOrders,
  listInvoices,
  listPaymentLedger,
  listComplianceChecks,
} from "@/server/repositories";

export const getVendors = createServerFn({ method: "GET" }).handler(() => listVendors());

export const getPurchaseOrders = createServerFn({ method: "GET" }).handler(() =>
  listPurchaseOrders(),
);

export const getInvoices = createServerFn({ method: "GET" }).handler(() => listInvoices());

export const getPaymentLedger = createServerFn({ method: "GET" }).handler(() =>
  listPaymentLedger(),
);

export const getComplianceChecks = createServerFn({ method: "GET" }).handler(() =>
  listComplianceChecks(),
);
