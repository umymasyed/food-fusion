"use client";
import { rupees } from "@ff/utils";
import { items, total } from "@ff/features/cart";
import type { Ticket } from "@ff/features/orders";
function Lines({ order }: { order: Ticket }) {
  return (
    <>
      {items(order).map((i) => (
        <p key={i.id}>
          {order.cart[i.id]} × {i.name}
          <b>{rupees(order.cart[i.id] * i.pricePaise)}</b>
        </p>
      ))}
      <h3>
        Subtotal <b>{rupees(total(order))}</b>
      </h3>
    </>
  );
}
import { useRegister } from "@/providers/RegisterProvider";
export default function InvoicesScreen() {
  const { receipts } = useRegister();
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Invoices</h1>{" "}
      <>
        {!receipts.length ? (
          <p>No demo receipts yet.</p>
        ) : (
          <button onClick={() => window.print()}>Print all receipts</button>
        )}
        {receipts.map((r, i) => (
          <section key={i}>
            <small>
              Demo receipt #{receipts.length - i} · {r.date}
            </small>
            <h2>
              Table {r.table} · {r.method}
            </h2>
            {r.order.customer}
            <Lines order={r.order} />
          </section>
        ))}
      </>
    </>
  );
}
