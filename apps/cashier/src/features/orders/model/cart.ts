import type { Ticket } from "./schema";
import { menu } from "./menu";
export const blank = (): Ticket => ({ cart: {}, customer: "", sent: false });
export const items = (t: Ticket) => menu.filter((i) => t.cart[i.id] > 0);
export const total = (t: Ticket) =>
  items(t).reduce((s, i) => s + i.price * t.cart[i.id], 0);

export function adjust(ticket: Ticket, id: string, delta: 1 | -1): Ticket {
  if (ticket.sent || !menu.some((i) => i.id === id)) return ticket;
  return {
    ...ticket,
    cart: { ...ticket.cart, [id]: Math.max(0, (ticket.cart[id] ?? 0) + delta) },
  };
}
