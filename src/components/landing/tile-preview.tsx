"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";
import { PreviewBoundary } from "@/components/site/preview-boundary";
import { cn } from "@/lib/utils";

/** Loads a preview shortly before it scrolls into view, so the page starts light. */
export function LazyPreview({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px 0px" });
  return <div ref={ref} className={cn("size-full", className)}>{near ? <PreviewBoundary>{children}</PreviewBoundary> : null}</div>;
}

/** Renders a full page at desktop size, scaled to the tile. Decorative, so it stays out of the tab order. */
export function ScaledPreview({ width, height, minScale = 0.5, children }: {
  width: number;
  height: number;
  minScale?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.max(minScale, entry.contentRect.width / width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width, minScale]);

  return (
    <div ref={ref} inert aria-hidden="true" className="relative size-full overflow-hidden">
      {scale === null ? null : (
        <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
          {children}
        </div>
      )}
    </div>
  );
}
