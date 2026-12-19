import { NextResponse, type NextRequest } from "next/server";
import { allowed, cookieName, demoEnabled, issue } from "./index";
import { demoTenant, type Role } from "@ff/config";
export function guard(role: Role) {
  return async (req: NextRequest) => {
    const p = req.nextUrl.pathname;
    if (
      p === "/sw.js" ||
      p === "/offline.html" ||
      p === "/login" ||
      p === "/forbidden" ||
      p === "/api/session" ||
      p === "/roles" ||
      p === "/" ||
      role === "customer"
    )
      return NextResponse.next();
    const cookie = req.cookies.get(cookieName + "_" + role)?.value;
    const host = req.nextUrl.hostname;
    const tenant = ["localhost", "127.0.0.1", "[::1]"].includes(host)
      ? demoTenant
      : host.split(".")[0];
    if (!demoEnabled() || !cookie || !(await allowed(cookie, role, tenant))) {
      if (p.startsWith("/api/"))
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      return NextResponse.redirect(
        new URL(
          cookie && tenant !== demoTenant ? "/forbidden" : "/login",
          req.url,
        ),
      );
    }
    return NextResponse.next();
  };
}
export function session(role: Role) {
  return async (req: NextRequest) => {
    if (
      !demoEnabled() ||
      !req.headers.get("content-type")?.startsWith("application/json")
    )
      return new Response(null, { status: 403 });
    const payload = await req.json().catch(() => null);
    if (payload?.code !== "1234") return new Response(null, { status: 401 });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(cookieName + "_" + role, await issue(role), {
      httpOnly: true,
      sameSite: "lax",
      secure: req.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 14400,
    });
    return res;
  };
}
