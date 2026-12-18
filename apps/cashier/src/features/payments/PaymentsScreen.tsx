"use client";
import { total } from "@/features/orders/model/cart";
import Link from "next/link";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/features/orders/components/TicketPanel";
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
          Last demo payment ₹{total(receipts[0].order)} ·{" "}
          <Link href="/invoices">View invoices</Link>
        </p>
      )}
    </>
  );
}
