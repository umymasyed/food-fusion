import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Ready Orders"
      links={["dashboard", "assigned-tables", "orders", "service-requests"]}
    />
  );
}
