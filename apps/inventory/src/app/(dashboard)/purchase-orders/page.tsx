import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Purchase Orders"
      links={["dashboard", "raw-materials", "stock", "recipes"]}
    />
  );
}
