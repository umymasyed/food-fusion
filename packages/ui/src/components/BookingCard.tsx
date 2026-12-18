"use client";
import { EllipsisVertical, Users } from "lucide-react";
import type { ReactNode } from "react";
export function BookingCard({
  name,
  id,
  time,
  people,
  children,
  actions,
}: {
  name: string;
  id: string;
  time: string;
  people: number;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <article>
      {actions && (
        <details>
          <summary aria-label="Booking options">
            <EllipsisVertical size={18} />
          </summary>
          <div>{actions}</div>
        </details>
      )}
      <p>
        Name: <strong>{name}</strong>
      </p>
      <p>Booking ID: {id}</p>
      <p>Date &amp; Time: {time}</p>
      {children}
      <footer>
        <span>Dine In</span>
        {people} <Users size={16} />
      </footer>
    </article>
  );
}
