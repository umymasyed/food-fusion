import Dexie, { type Table } from "dexie";
import type { Scope, Line } from "@ff/types";
export interface Pending extends Scope {
  id: string;
  items: Line[];
  createdAt: number;
}
export function orderQueue(scope: Scope) {
  const db = new Dexie(
    "ff-orders-" + JSON.stringify([scope.tenantId, scope.branchId]),
  );
  db.version(1).stores({ pending: "id,createdAt" });
  const pending: Table<Pending, string> = db.table("pending");
  return {
    enqueue: (items: Line[]) =>
      pending.add({
        ...scope,
        items,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      }),
    async flush(
      send: (row: Pending, headers: Record<string, string>) => Promise<void>,
    ) {
      for (const row of await pending.orderBy("createdAt").toArray()) {
        await send(row, { "Idempotency-Key": row.id });
        await pending.delete(row.id);
      }
    },
    close: () => db.close(),
  };
}
