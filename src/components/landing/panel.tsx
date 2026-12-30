import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

/** Rounded surface that lifts in on scroll. In dark mode it raises the theme tokens so outlined buttons stay visible on it. */
export function Panel({ className, ...props }: ComponentProps<typeof Reveal>) {
  return (
    <Reveal
      className={cn(
        "min-w-0 rounded-[28px] bg-(--landing-surface) p-6 sm:p-8 dark:[--background:#242424] dark:[--border:#3a3a3a] dark:[--input:#3a3a3a]",
        className,
      )}
      {...props}
    />
  );
}

export function PanelTitle({ size = "default", className, ...props }: ComponentProps<"h3"> & { size?: "default" | "lg" }) {
  return (
    <h3
      className={cn(
        "landing-title font-medium",
        size === "lg"
          ? "max-w-[14ch] text-[1.75rem] leading-[1.15] tracking-[-0.035em] sm:text-[2.25rem]"
          : "text-[1.25rem] leading-[1.4] tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

export function PanelCopy({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("landing-copy max-w-[46ch] text-[1.0625rem] leading-[1.55] tracking-[-0.01em]", className)} {...props} />;
}
