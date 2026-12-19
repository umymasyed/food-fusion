import { create } from "zustand";
export const useMenuFilter = create<{
  query: string;
  setQuery: (q: string) => void;
}>((set) => ({ query: "", setQuery: (query) => set({ query }) }));

import type { Ticket } from "../orders";
import { menu } from "../menu";
import { calculateBill } from "../billing";
export const blank = (): Ticket => ({ cart: {}, customer: "", sent: false });
export const items = (t: Ticket) => menu.filter((i) => t.cart[i.id] > 0);
export function total(t: Ticket) {
  return calculateBill(
    items(t).map((i) => ({ quantity: t.cart[i.id], pricePaise: i.pricePaise })),
  ).totalPaise;
}
export function adjust(ticket: Ticket, id: string, delta: 1 | -1): Ticket {
  if (ticket.sent || !menu.some((i) => i.id === id)) return ticket;
  return {
    ...ticket,
    cart: { ...ticket.cart, [id]: Math.max(0, (ticket.cart[id] ?? 0) + delta) },
  };
}
