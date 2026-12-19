"use client";
import { rupees } from "@ff/utils";
import { blank, total } from "@ff/features/cart";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/modules/orders/components/TicketPanel";
import { useRegister } from "@/providers/RegisterProvider";
export default function OrdersScreen() {
  const { tickets, table, save } = useRegister();
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Orders</h1>
      <ActiveTable />{" "}
      <div className="tiles">
        {Array.from({ length: 18 }, (_, i) => {
          const t = tickets[i + 1] ?? blank();
          if (!total(t)) return null;
          return (
            <button
              key={i}
              className="tile"
              aria-pressed={table === i + 1}
              onClick={() => save({ table: i + 1 })}
            >
              Table {i + 1}
              <h2>{t.sent ? "KOT sent" : total(t) ? "Draft" : "Available"}</h2>
              {rupees(total(t))}
            </button>
          );
        })}
      </div>
      <TicketPanel view="orders" />
    </>
  );
}
