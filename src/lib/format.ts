// Indian-locale currency + presentation-tone helpers. Amounts are stored as
// plain numbers in MongoDB and formatted for display here, so the DB holds data
// rather than pre-formatted strings.

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 285400 -> "₹2,85,400" */
export function formatINR(amount: number): string {
  return inr.format(amount);
}

type Tone = "emerald" | "amber" | "rose" | "brand";

/** Risk level -> pill tone. */
export function riskTone(risk: string): Tone {
  if (risk === "High") return "rose";
  if (risk === "Medium") return "amber";
  return "emerald";
}

/** PO status -> pill tone. */
export function poTone(status: string): Tone {
  if (status === "Partial" || status === "In Transit") return "amber";
  if (status === "Delivered" || status === "Completed") return "emerald";
  return "brand";
}

/** PO statuses that show a check mark. */
export function poIsDone(status: string): boolean {
  return status === "Delivered" || status === "Completed";
}

/** 3-way-match label -> pill tone. */
export function matchTone(match: string): Tone {
  if (match.includes("✓")) return "emerald";
  if (/missing|blocked/i.test(match)) return "rose";
  return "amber";
}

/** Compliance check status -> pill tone. */
export function checkTone(status: string): Tone {
  if (status === "Fail") return "rose";
  if (status === "Warn" || status === "Expiring") return "amber";
  return "emerald";
}
