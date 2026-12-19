"use client";
import { useRegister } from "@/providers/RegisterProvider";
import { total } from "@ff/features/cart";
import { rupees } from "@ff/utils";
export default function DemoBill({ table }: { table: number }) {
  const t = useRegister().tickets[table];
  return (
    <section>
      <h1>Demo ticket T{table}</h1>
      {t ? rupees(total(t)) : "No open ticket"}
    </section>
  );
}
