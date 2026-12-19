"use client";
import { useRef } from "react";
import { RoleIcon, Login } from "@ff/ui";
import { ports } from "@ff/config";
import "@fontsource/montserrat-alternates/latin-600.css";
const options = [
  ["Cashier", "cashier"],
  ["Staff", "waiter"],
  ["Captain", "manager"],
  ["Chef", "kitchen"],
] as const;
export default function Roles() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <h1 className="text-brand! text-[clamp(1.85rem,4.45vw,6rem)]! font-semibold! drop-shadow-md font-[Montserrat_Alternates]!">
        FOOD FUSION
      </h1>
      <div className="choices">
        {options.map(([name, role], index) => (
          <button
            className="bg-transparent! border-0! p-0! text-[inherit]! hover:-translate-y-1 transition-transform"
            key={role}
            onClick={() => {
              if (role === "cashier") dialog.current?.showModal();
              else window.location.assign("http://127.0.0.1:" + ports[role]);
            }}
          >
            <RoleIcon index={index} />
            {name}
          </button>
        ))}
      </div>
      <dialog aria-label="Cashier sign-in" ref={dialog}>
        <button
          aria-label="Close"
          className="absolute right-3 top-1 w-9! p-1!"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <RoleIcon index={0} />
        <h2>Cashier</h2>
        <Login role="Cashier" home="/pos" modal />
      </dialog>
    </>
  );
}
