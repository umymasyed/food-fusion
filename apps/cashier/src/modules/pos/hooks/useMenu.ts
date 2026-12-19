import { createClient } from "@ff/api-client";
import { demoTenant, demoBranch } from "@ff/config";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
const request = createClient("", {
  tenantId: demoTenant,
  branchId: demoBranch,
});
const schema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    pricePaise: z.number().int().nonnegative(),
  }),
);
export function useMenu() {
  return useQuery({
    queryKey: [demoTenant, demoBranch, "menu"],
    queryFn: ({ signal }) =>
      request("/api/menu", (value) => schema.parse(value), { signal }),
  });
}
