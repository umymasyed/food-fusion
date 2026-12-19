import { guard } from "@ff/auth-client/server";
import type { NextRequest } from "next/server";
const run = guard("super-admin");
export function proxy(request: NextRequest) {
  return run(request);
}
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|icons/).*)",
  ],
};
