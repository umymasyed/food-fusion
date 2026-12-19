import type { ReactNode } from "react";
import { AppShell } from "@ff/ui";
import { routes } from "@/components/layout/Navigation";
import "./globals.css";
import "@ff/ui/style.css";
import Providers from "./providers";
export const metadata = { title: "Food Fusion · Waiter" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell role="Waiter" routes={routes}>
            {children}
          </AppShell>
        </Providers>
      </body>
    </html>
  );
}
