import type { ReactNode } from "react";
import { AppShell } from "@ff/ui";
import { routes } from "@/components/layout/Navigation";
import "@ff/ui/style.css";
export const metadata = { title: "Food Fusion · Waiter" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell role="Waiter" routes={routes}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
