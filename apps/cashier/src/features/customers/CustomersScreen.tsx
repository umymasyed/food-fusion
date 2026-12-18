"use client";
import ActiveTable from "@/components/common/ActiveTable";
import { useRegister } from "@/providers/RegisterProvider";
export default function CustomersScreen() {
  const { current, table, update } = useRegister();
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Customers</h1>
      <ActiveTable />{" "}
      <section>
        <label>
          Guest name{" "}
          <input
            placeholder="Walk-in guest"
            value={current.customer}
            onChange={(e) => update({ customer: e.target.value })}
          />
        </label>
        <p>Saved for table {table} in this browser.</p>
      </section>
    </>
  );
}
