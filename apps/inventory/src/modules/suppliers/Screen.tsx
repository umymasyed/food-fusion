import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Suppliers"
      links={["dashboard", "raw-materials", "stock", "recipes"]}
    />
  );
}
