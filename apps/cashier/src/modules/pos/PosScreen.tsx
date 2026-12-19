"use client";
import { rupees } from "@ff/utils";
import { useMenu } from "./hooks/useMenu";
import { useMenuFilter } from "@ff/features/cart";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/modules/orders/components/TicketPanel";
import { useRegister } from "@/providers/RegisterProvider";
export default function PosScreen() {
  const { current, change } = useRegister();
  const { query: search, setQuery: find } = useMenuFilter();
  const { data: menu = [], isPending, isError, refetch } = useMenu();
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
          {isPending && <p role="status">Loading menu…</p>}
          {isError && <button onClick={() => refetch()}>Retry menu</button>}
          {!isPending &&
            !isError &&
            !menu.some((i) =>
              i.name.toLowerCase().includes(search.toLowerCase()),
            ) && <p>No matching dishes</p>}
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
                  <h2>{i.name}</h2>
                  {rupees(i.pricePaise)}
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
