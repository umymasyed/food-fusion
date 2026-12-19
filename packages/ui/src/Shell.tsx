"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PanelLeft,
  Home,
  BookOpen,
  Armchair,
  ClipboardList,
  CalendarClock,
  Users,
  Receipt,
  Wallet,
  Files,
  Clock,
  LayoutGrid,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
const icons: Record<string, typeof Home> = {
  roles: Home,
  pos: BookOpen,
  tables: Armchair,
  orders: ClipboardList,
  schedule: CalendarClock,
  customers: Users,
  billing: Receipt,
  payments: Wallet,
  invoices: Files,
  attendance: Clock,
};
const labels: Record<string, string> = { roles: "Home", pos: "Menu" };
export function Brand() {
  return <div className="brand">FOOD FUSION</div>;
}
export function AppShell({
  role,
  routes,
  children,
}: {
  role: string;
  routes: string[];
  children: ReactNode;
}) {
  const path = usePathname();
  const [mini, toggle] = useState(false);
  const [open, show] = useState(false);
  if (["/roles", "/login", "/forbidden"].includes(path))
    return <main className="roles">{children}</main>;
  return (
    <div className={mini ? "shell mini" : "shell"}>
      <aside>
        <button
          className="fold"
          aria-label="Toggle navigation"
          onClick={() => toggle(!mini)}
        >
          <PanelLeft size={18} />
        </button>
        <Brand />
        <div className="profile">
          {role === "Cashier" && (
            <>
              <div className="avatar">SK</div>
              Shumaila Khan
            </>
          )}
          <div>{role}</div>
        </div>
        <nav>
          {routes.map((k) => {
            const Icon = icons[k] || LayoutGrid;
            return (
              <Link
                href={"/" + k}
                title={labels[k] || k}
                key={k}
                aria-current={path === "/" + k ? "page" : undefined}
              >
                <i>
                  <Icon size={18} />
                </i>
                <span>{labels[k] || k.replaceAll("-", " ")}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <main>{children}</main>
      <div className={open ? "rail expanded" : "rail"}>
        <button
          aria-label="Toggle shortcuts"
          aria-expanded={open}
          onClick={() => show(!open)}
        >
          {open ? <ChevronsRight /> : <ChevronsLeft />}
        </button>
        {open && (
          <>
            <h2>Quick links</h2>
            {routes.slice(0, 6).map((k) => (
              <Link key={k} href={"/" + k} onClick={() => show(false)}>
                {labels[k] || k.replaceAll("-", " ")}
              </Link>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
