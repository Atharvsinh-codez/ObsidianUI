import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import "./soft-button.css";

/** The landing page's small secondary action: outlined, or quiet when it sits beside an outlined one. */
export function SoftButton({ quiet = false, className, ...props }: Omit<ComponentProps<typeof Button>, "variant" | "size"> & { quiet?: boolean }) {
  return (
    <Button
      size="sm"
      variant={quiet ? "ghost" : "outline"}
      className={cn("soft-button rounded-[10px] px-3.5 font-normal", quiet ? "landing-copy" : "shadow-none", className)}
      {...props}
    />
  );
}

/** Label that blurs away upward on hover while a fresh copy comes into focus from below. */
export function SoftLabel({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("soft-label", className)} data-text={children}>
      <span>{children}</span>
    </span>
  );
}

/** Crossfades between two labels through a blur. Holds the wider one's width so the button never jumps. */
export function SoftSwap({ active, from, to }: { active: boolean; from: string; to: string }) {
  return (
    <span className="soft-swap">
      <span data-shown={!active} aria-hidden={active}><SoftLabel>{from}</SoftLabel></span>
      <span data-shown={active} aria-hidden={!active}>{to}</span>
    </span>
  );
}
