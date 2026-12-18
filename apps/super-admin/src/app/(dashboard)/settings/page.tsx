import Preview from "@ff/ui";
export default function Page() {
  return (
    <Preview
      title="Settings"
      links={["dashboard", "restaurants", "subscriptions", "plans"]}
    />
  );
}
