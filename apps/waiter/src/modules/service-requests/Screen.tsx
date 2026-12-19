import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Service Requests"
      links={["dashboard", "assigned-tables", "orders", "ready-orders"]}
    />
  );
}
