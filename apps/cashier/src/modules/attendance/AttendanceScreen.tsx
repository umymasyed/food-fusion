"use client";
import { useRegister } from "@/providers/RegisterProvider";
export default function AttendanceScreen() {
  const { shift, save } = useRegister();
  return (
    <>
      <small>Food Fusion · Local demo</small>
      <h1>Attendance</h1>{" "}
      <section>
        <h2>{shift ? "Shift started " + shift : "Off shift"}</h2>
        <button
          onClick={() =>
            save({ shift: shift ? "" : new Date().toLocaleString() })
          }
        >
          {shift ? "Punch out" : "Punch in"}
        </button>
      </section>
    </>
  );
}
