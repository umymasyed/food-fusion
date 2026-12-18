import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Pending Bills"
      links={["dashboard", "assigned-tables", "orders", "ready-orders"]}
    />
  );
}
