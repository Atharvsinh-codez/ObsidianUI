"use client";

import type { ComponentProps } from "react";
import { motion, type Transition } from "motion/react";
import { TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface UnderlineTabsTriggerProps extends ComponentProps<typeof TabsTrigger> {
    active: boolean;
    /** Shared by every trigger in one list, so the underline slides between them. */
    underlineId: string;
    transition: Transition;
}

export function UnderlineTabsTrigger({ active, underlineId, transition, className, children, ...props }: UnderlineTabsTriggerProps) {
    return (
        <TabsTrigger
            className={cn("relative h-8 flex-none rounded-none border-0 px-2 text-xs font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:bg-transparent", className)}
            {...props}
        >
            {children}
            {active && <motion.span aria-hidden="true" layoutId={underlineId} className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-foreground" transition={transition} />}
        </TabsTrigger>
    );
}
