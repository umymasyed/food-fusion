"use client";
import { rupees } from "@ff/utils";
import { total } from "@ff/features/cart";
import Link from "next/link";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/modules/orders/components/TicketPanel";
import { useRegister } from "@/providers/RegisterProvider";
export default function PaymentsScreen() {
  const { receipts } = useRegister();
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Payments</h1>
      <ActiveTable />
      <TicketPanel view="payments" />{" "}
      {receipts.length > 0 && (
        <p>
          Last demo payment {rupees(total(receipts[0].order))} ·{" "}
          <Link href="/invoices">View invoices</Link>
        </p>
      )}
    </>
  );
}
