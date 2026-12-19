"use client";
import { rupees } from "@ff/utils";
import { useState } from "react";
import { items, total } from "@ff/features/cart";
import { useRegister } from "@/providers/RegisterProvider";
import Link from "next/link";
export default function TicketPanel({
  view,
}: {
  view: "pos" | "orders" | "billing" | "payments";
}) {
  const { current, table, change, update, settle } = useRegister();
  const [method, pay] = useState("Cash");
  return (
    <section>
      <small>
        Table {table} · {current.sent ? "KOT sent · demo" : "Draft"}
      </small>
      <h2>{current.customer || "Walk-in guest"}</h2>
      {!total(current) && <p>Select dishes on the POS screen.</p>}
      {items(current).map((i) => (
        <div className="line" key={i.id}>
          <span>{i.name}</span>
          <button
            disabled={current.sent}
            aria-label={"Remove " + i.name}
            onClick={() => change(i.id, -1)}
          >
            −
          </button>
          {current.cart[i.id]}
          <button
            disabled={current.sent}
            aria-label={"Add " + i.name}
            onClick={() => change(i.id, 1)}
          >
            +
          </button>
          {rupees(current.cart[i.id] * i.pricePaise)}
        </div>
      ))}
      <h3>
        Subtotal <b>{rupees(total(current))}</b>
      </h3>
      {!current.sent ? (
        <>
          <button
            className="primary"
            disabled={!total(current)}
            onClick={() => update({ sent: true })}
          >
            Send demo KOT
          </button>{" "}
          <Link href="/pos">Menu</Link>
        </>
      ) : view === "payments" ? (
        <>
          <select
            aria-label="Method"
            value={method}
            onChange={(e) => pay(e.target.value)}
          >
            {["Cash", "UPI", "Card"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button className="primary" onClick={() => settle(method)}>
            Record demo payment
          </button>
        </>
      ) : (
        <Link
          className="primary"
          href={view === "billing" ? "/payments" : "/billing"}
        >
          {view === "billing" ? "Choose payment" : "Review bill"}
        </Link>
      )}
    </section>
  );
}
