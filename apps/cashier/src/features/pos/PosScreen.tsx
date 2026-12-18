"use client";
import { menu } from "@/features/orders/model/menu";
import { useState } from "react";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/features/orders/components/TicketPanel";
import { useRegister } from "@/providers/RegisterProvider";
export default function PosScreen() {
  const { current, change } = useRegister();
  const [search, find] = useState("");
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Point of sale</h1>
      <ActiveTable />{" "}
      <div className="grid">
        <section>
          <input
            placeholder="Search menu"
            aria-label="Search menu"
            value={search}
            onChange={(e) => find(e.target.value)}
          />
          <div className="tiles">
            {menu
              .filter((i) =>
                i.name.toLowerCase().includes(search.toLowerCase()),
              )
              .map((i) => (
                <button
                  disabled={current.sent}
                  className="tile"
                  key={i.id}
                  onClick={() => change(i.id, 1)}
                >
                  <small>{i.id}　 /　 VEG</small>
                  <h2>{i.name}</h2>₹{i.price}
                  <b>＋</b>
                </button>
              ))}
          </div>
          {current.sent && (
            <p>
              This ticket is locked for billing. Select another table to take a
              new order.
            </p>
          )}
        </section>
        <TicketPanel view="pos" />
      </div>
    </>
  );
}
