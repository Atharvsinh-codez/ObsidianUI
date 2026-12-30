"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { createLiquid, type Liquid } from "./liquid-highlight-gl";
import "./liquid-highlight.css";

/** Highlighted phrase that fills with liquid on hover: a white mist, then light blue. */
export function LiquidHighlight({ children, className }: { children: string; className?: string }) {
  const host = useRef<HTMLSpanElement>(null);
  const liquid = useRef<Liquid | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => () => {
    liquid.current?.destroy();
    liquid.current = null;
  }, []);

  const handlePointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const next = event.type === "pointerenter";
    // The WebGL context is only created once someone actually hovers.
    if (next && host.current) liquid.current ??= createLiquid(host.current, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    liquid.current?.setActive(next);
    setActive(next);
  };

  return (
    <span
      className={cn("liquid-highlight", className)}
      data-active={active}
      onPointerEnter={handlePointer}
      onPointerLeave={handlePointer}
    >
      <span ref={host} className="liquid-highlight-canvas" aria-hidden="true" />
      {children}
    </span>
  );
}
