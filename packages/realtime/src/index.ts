import { io } from "socket.io-client";
import type { OrderEvent, Scope } from "@ff/types";
export function connectOrders(
  url: string,
  scope: Scope,
  onChange: (e: OrderEvent) => void,
) {
  const socket = io(url, { withCredentials: true, auth: scope });
  socket.on("order.updated", (e: OrderEvent) => {
    if (e?.tenantId === scope.tenantId && e.branchId === scope.branchId)
      onChange(e);
  });
  return () => {
    socket.disconnect();
  };
}
