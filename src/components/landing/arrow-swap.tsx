import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import "./arrow-swap.css";

/** One arrow leaves up-right while its twin slides in. Plays when a parent with `data-arrow-swap` is hovered or focused. */
export function ArrowSwap({ className }: { className?: string }) {
  return (
    <span className={cn("arrow-swap", className)} aria-hidden="true">
      <ArrowUpRight className="arrow-swap-out" strokeWidth={2} />
      <ArrowUpRight className="arrow-swap-in" strokeWidth={2} />
    </span>
  );
}
