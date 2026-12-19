import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
const badge = cva("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", {
  variants: { tone: { neutral: "bg-stone-100 text-stone-700", success: "bg-green-100 text-green-900", warning: "bg-amber-100 text-amber-900" } },
  defaultVariants: { tone: "neutral" },
});
export function StatusBadge({children, tone, className}: VariantProps<typeof badge> & { children: ReactNode; className?: string }) {
  return <span className={cn(badge({tone}), className)}>{children}</span>;
}
