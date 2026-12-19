import type { Scope } from "@ff/types";
export function createClient(base: string, scope: Scope) {
  return async function request<T>(
    path: string,
    parse: (val: unknown) => T,
    options: RequestInit = {},
  ) {
    const headers = new Headers(options.headers);
    headers.set("X-Tenant-Id", scope.tenantId);
    headers.set("X-Branch-Id", scope.branchId);
    const result = await fetch(base + path, {
      ...options,
      credentials: "include",
      headers,
      signal: options.signal ?? AbortSignal.timeout(12000),
    });
    if (!result.ok)
      throw new Error("API request failed (" + result.status + ")");
    return parse(await result.json());
  };
}
export const generateIdempotencyKey = () => crypto.randomUUID();
