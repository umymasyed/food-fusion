import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Dashboard"
      links={["staff", "attendance", "shifts", "floors"]}
    />
  );
}
