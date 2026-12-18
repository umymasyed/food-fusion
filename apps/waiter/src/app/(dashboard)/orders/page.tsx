import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Orders"
      links={[
        "dashboard",
        "assigned-tables",
        "ready-orders",
        "service-requests",
      ]}
    />
  );
}
