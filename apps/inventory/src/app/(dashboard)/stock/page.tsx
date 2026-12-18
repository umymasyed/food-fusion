import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Stock"
      links={["dashboard", "raw-materials", "recipes", "suppliers"]}
    />
  );
}
