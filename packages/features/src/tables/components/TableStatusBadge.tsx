export const colors = {
  available: "#fff",
  reserved: "#bddbff",
  seated: "#ffd3a8",
  pending: "#ffec96",
  preparing: "#e0ccff",
  ready: "#b4f1c0",
  payment: "#ffb5ad",
  inactive: "#ddd",
};
export function TableStatusBadge({ status }: { status: keyof typeof colors }) {
  return (
    <span
      className="inline-flex rounded-full px-2 py-1 text-xs capitalize"
      style={{ backgroundColor: colors[status] }}
    >
      {status}
    </span>
  );
}
