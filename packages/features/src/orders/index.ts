import { z } from "zod";
const ticketSchema = z.object({
  cart: z.record(z.string(), z.number().int().nonnegative()),
  customer: z.string(),
  sent: z.boolean(),
});
export const registerSchema = z.object({
  table: z.number().int().min(1).max(18),
  tickets: z.record(z.string(), ticketSchema),
  receipts: z.array(
    z.object({
      table: z.number(),
      order: ticketSchema,
      method: z.string(),
      date: z.string(),
    }),
  ),
  shift: z.string(),
});
export type Ticket = z.infer<typeof ticketSchema>;
export type Data = z.infer<typeof registerSchema>;
