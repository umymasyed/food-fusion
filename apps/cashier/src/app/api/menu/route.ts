import { allowed, cookieName, demoEnabled } from "@ff/auth-client";
import { cookies } from "next/headers";
import { menu } from "@ff/features/menu";
export async function GET() {
  const token = (await cookies()).get(cookieName + "_cashier")?.value;
  if (!demoEnabled() || !token || !(await allowed(token, "cashier")))
    return new Response(null, { status: 401 });
  return Response.json(menu, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
