import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Dashboard"
      links={["assigned-tables", "orders", "ready-orders", "service-requests"]}
    />
  );
}
