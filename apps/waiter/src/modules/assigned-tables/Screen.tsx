import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Assigned Tables"
      links={["dashboard", "orders", "ready-orders", "service-requests"]}
    />
  );
}
