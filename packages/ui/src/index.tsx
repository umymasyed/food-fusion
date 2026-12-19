import Link from "next/link";
import { StatusBadge } from "./components/StatusBadge";
export default function Preview({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <>
      <StatusBadge tone="warning">Not connected</StatusBadge>
      <h1>{title}</h1>
      <section className="mt-4 rounded-2xl bg-white/95 p-6 shadow-sm">
        <h2>Available routes</h2>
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

export * from "./components/Login";

export * from "./components/StatusBadge";
export * from "./lib/cn";
