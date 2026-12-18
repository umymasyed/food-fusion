"use client";
import { ChefHat, ClipboardList, Star, Users } from "lucide-react";
export function RoleIcon({ index }: { index: number }) {
  const Icon = [ClipboardList, Users, Star, ChefHat][index] || Users;
  return (
    <span className={"roleIcon icon" + index}>
      <Icon size="45%" strokeWidth={1.8} />
    </span>
  );
}
