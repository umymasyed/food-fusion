import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Inventory"
      links={["dashboard", "staff", "attendance", "shifts"]}
    />
  );
}
