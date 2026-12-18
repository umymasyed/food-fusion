"use client";
import {
  useState,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { Data, Ticket } from "@/features/orders/model/schema";
import { blank, total, adjust } from "@/features/orders/model/cart";
import {
  readRegister,
  writeRegister,
} from "@/features/orders/services/storage";
function useRegisterState() {
  const [data, set] = useState<Data>({
    table: 1,
    tickets: {},
    receipts: [],
    shift: "",
  });
  const [ready, start] = useState(false);
  const [error, warn] = useState("");
  useEffect(() => {
    try {
      const stored = readRegister();
      if (stored) set(stored);
      start(true);
    } catch {
      warn(
        "Cannot load register. Check site storage or restore a valid demo backup.",
      );
    }
  }, []);
  function save(change: Partial<Data>) {
    const next = { ...data, ...change };
    try {
      writeRegister(next);
      warn("");
      set(next);
      return true;
    } catch {
      warn("Could not save changes. Check browser storage.");
      return false;
    }
  }
  const { table, tickets, receipts, shift } = data;
  const current = tickets[table] ?? blank();
  function update(part: Partial<Ticket>) {
    save({ tickets: { ...tickets, [table]: { ...current, ...part } } });
  }
  function change(id: string, n: 1 | -1) {
    update(adjust(current, id, n));
  }
  function settle(method: string) {
    if (!current.sent || !total(current)) return;
    save({
      receipts: [
        { table, order: current, method, date: new Date().toLocaleString() },
        ...receipts,
      ],
      tickets: { ...tickets, [table]: blank() },
    });
  }

  return {
    table,
    tickets,
    receipts,
    shift,
    current,
    update,
    save,
    change,
    settle,
    error,
    ready,
  };
}
const Context = createContext<ReturnType<typeof useRegisterState> | null>(null);
export function useRegister() {
  const state = useContext(Context);
  if (!state) throw new Error("Missing RegisterProvider");
  return state;
}
export default function RegisterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const state = useRegisterState();
  return (
    <Context.Provider value={state}>
      {state.error && <p role="alert">{state.error}</p>}
      {state.ready ? children : !state.error && <p>Opening register…</p>}
    </Context.Provider>
  );
}
