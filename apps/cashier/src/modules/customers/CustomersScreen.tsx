"use client";
import ActiveTable from "@/components/common/ActiveTable";
import { useRegister } from "@/providers/RegisterProvider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
const schema = z.object({ customer: z.string().trim().max(80) });
function GuestForm() {
  const { current, table, update } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful, isDirty },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { customer: current.customer },
  });
  return (
    <form
      onSubmit={handleSubmit((value) => {
        update(value);
        reset(value);
      })}
    >
      <label>
        Guest name
        <input {...register("customer")} placeholder="Walk-in guest" />
      </label>
      {errors.customer && <p role="alert">{errors.customer.message}</p>}
      <button className="primary">Save guest</button>
      {isSubmitSuccessful && !isDirty && <p>Table {table} · Saved locally</p>}
    </form>
  );
}
export default function CustomersScreen() {
  const { table } = useRegister();
  return (
    <>
      <h1>Customers</h1>
      <ActiveTable />
      <GuestForm key={table} />
    </>
  );
}
