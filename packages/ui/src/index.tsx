import Link from "next/link";
export default function Preview({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <>
      <small>Screen preview</small>
      <h1>{title}</h1>
      <section>
        <h2>Explore this workspace</h2>
        <p>
          This route is ready for development. Data and actions are not
          connected yet.
        </p>
        {links.map((href) => (
          <Link className="tile" key={href} href={"/" + href}>
            {href.replaceAll("-", " ")} ↗
          </Link>
        ))}
      </section>
    </>
  );
}
export * from "./Shell";
export * from "./components/Toolbar";
export * from "./components/TableCard";
export * from "./components/BookingCard";
export * from "./components/ConfirmDialog";
export * from "./components/RoleIcon";

