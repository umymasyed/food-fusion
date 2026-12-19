import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Recipes"
      links={["dashboard", "raw-materials", "stock", "suppliers"]}
    />
  );
}
