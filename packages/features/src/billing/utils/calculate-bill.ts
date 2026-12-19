import type { Line } from "@ff/types";
function valid(value: number) {
  if (!Number.isSafeInteger(value) || value < 0)
    throw new RangeError("Invalid bill value");
  return value;
}
export function calculateBill(lines: Line[], discountPaise = 0, taxBps = 0) {
  const subtotalPaise = lines.reduce(
    (sum, l) => valid(sum + valid(l.pricePaise) * valid(l.quantity)),
    0,
  );
  const taxable = valid(subtotalPaise - valid(discountPaise));
  const taxPaise = Math.round(valid(taxable * valid(taxBps)) / 10000);
  return {
    subtotalPaise,
    discountPaise,
    taxPaise,
    totalPaise: valid(taxable + taxPaise),
  };
}
