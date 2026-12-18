"use client";
import { total } from "@/features/orders/model/cart";
import TableBoard from "@/features/tables/TableBoard";
import { useRegister } from "@/providers/RegisterProvider";
export default function TablesScreen() {
  const { table, tickets, save } = useRegister();
  return (
    <>
      {" "}
      <TableBoard
        active={table}
        guest={(id) =>
          tickets[id]?.customer ||
          (tickets[id] && total(tickets[id]) ? "In use" : "")
        }
        choose={(id) => {
          if (save({ table: id })) window.location.assign("/pos");
        }}
      />
    </>
  );
}
