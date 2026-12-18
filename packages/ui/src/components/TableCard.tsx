"use client";
import { Armchair, ReceiptText } from "lucide-react";
export function TableCard({
  id,
  guest,
  active,
  choose,
}: {
  id: number;
  guest: string;
  active: boolean;
  choose: () => void;
}) {
  return (
    <button className="tableCard" aria-pressed={active} onClick={choose}>
      <span className="wood">
        <Armchair size={32} />
      </span>
      <ReceiptText size={18} />
      Table {id}
      <strong>{guest || "Available"}</strong>
    </button>
  );
}
