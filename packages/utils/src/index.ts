export function rupees(paise: number) {
  if (!Number.isSafeInteger(paise)) throw new Error("Expected integer paise");
  return (
    "₹" + (paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })
  );
}
