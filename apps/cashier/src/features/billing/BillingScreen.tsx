"use client";
import ActiveTable from "@/components/common/ActiveTable";
import TicketPanel from "@/features/orders/components/TicketPanel";
export default function BillingScreen() {
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Billing</h1>
      <ActiveTable />
      <TicketPanel view="billing" />
    </>
  );
}
