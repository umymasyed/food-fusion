import { SignJWT, jwtVerify } from "jose";
import { demoTenant, demoBranch, type Role } from "@ff/config";
export const cookieName = "ff_demo";
export function demoEnabled() {
  return (
    process.env.NODE_ENV === "development" || process.env.FF_DEMO === "true"
  );
}
function key() {
  const secret =
    process.env.FF_SESSION_SECRET ||
    (process.env.NODE_ENV === "development"
      ? "public-development-key-for-loopback-demo-only"
      : "");
  if (!secret || secret.length < 32)
    throw new Error("Set FF_SESSION_SECRET with 32 or more characters");
  return new TextEncoder().encode(secret);
}
export async function issue(role: Role) {
  return new SignJWT({ role, tenantId: demoTenant, branchId: demoBranch })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("ff-demo")
    .setAudience(role)
    .setIssuedAt()
    .setExpirationTime("4h")
    .sign(key());
}
export async function allowed(
  token: string,
  role: Role,
  tenant = demoTenant,
  branch = demoBranch,
) {
  try {
    const { payload } = await jwtVerify(token, key(), {
      issuer: "ff-demo",
      audience: role,
      algorithms: ["HS256"],
    });
    return (
      payload.role === role &&
      payload.tenantId === tenant &&
      payload.branchId === branch
    );
  } catch {
    return false;
  }
}
