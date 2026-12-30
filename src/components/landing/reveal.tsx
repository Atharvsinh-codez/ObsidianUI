"use client";

import { useRef, type ComponentProps, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";
import "./landing-motion.css";

/** Plays once, the first time it scrolls into view. "lift" moves the whole block, "words" leaves the motion to `UnveilWords` inside it. */
export function Reveal({ delay = 0, effect = "lift", className, style, ...props }: ComponentProps<"div"> & { delay?: number; effect?: "lift" | "words" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -6% 0px" });

  return (
    <div
      ref={ref}
      data-inview={inView}
      className={cn(effect === "lift" ? "landing-reveal" : "landing-unveil-words", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
      {...props}
    />
  );
}
