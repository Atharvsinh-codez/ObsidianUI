import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function CodeCard({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot="code-card" className={cn("min-w-0 rounded-2xl bg-muted p-1", className)} {...props} />;
}

export function CodeCardHeader({ className, ...props }: ComponentProps<"div">) {
    return <div className={cn("flex min-h-10 items-center justify-between gap-2 px-3 pb-1", className)} {...props} />;
}

export function CodeCardTitle({ className, ...props }: ComponentProps<"span">) {
    return <span className={cn("truncate text-sm font-medium text-foreground", className)} {...props} />;
}

export function CodeCardBody({ className, ...props }: ComponentProps<"div">) {
    return <div className={cn("min-w-0 rounded-xl border border-border bg-background p-4", className)} {...props} />;
}
