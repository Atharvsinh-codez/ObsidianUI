"use client";

import { useRef, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";
import { ArrowSwap } from "./arrow-swap";
import "./landing-motion.css";
import "./showcase-tile.css";

export type ShowcaseTileProps = {
  title: string;
  href: string;
  description: string;
  builtWith?: string[];
  /** The live component. It stays outside the link so it can be used in place. */
  children: ReactNode;
  className?: string;
  stageClassName?: string;
  /** Milliseconds to wait before the tile lifts in on scroll. Leave out for tiles that are visible on load. */
  revealDelay?: number;
  /** Opens the tile out of a blur instead of lifting it: from its center, or outward from its left or right edge. */
  unveil?: "center" | "left" | "right";
};

export function ShowcaseTile({ title, href, description, builtWith, children, className, stageClassName, revealDelay, unveil }: ShowcaseTileProps) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: unveil ? "0px 0px -22% 0px" : "0px 0px -6% 0px" });
  const reveals = revealDelay !== undefined;

  return (
    <li
      ref={ref}
      data-arrow-swap=""
      data-unveil={unveil}
      data-inview={reveals ? inView : undefined}
      className={cn("landing-tile", reveals && !unveil && "landing-reveal", className)}
      style={reveals ? { "--reveal-delay": `${revealDelay}ms` } as CSSProperties : undefined}
    >
      <div className={cn("landing-tile-stage", stageClassName)}>{children}</div>
      <div className="landing-tile-body">
        <h3 className="landing-tile-title">
          <Link href={href} prefetch={false} className="landing-tile-link">
            {title}
            <ArrowSwap />
          </Link>
        </h3>
        <p className="landing-tile-description">{description}</p>
        {builtWith?.length ? (
          <p className="landing-tile-parts"><span className="sr-only">Built with </span>{builtWith.join(", ")}</p>
        ) : null}
      </div>
    </li>
  );
}

/** The list that holds showcase tiles. Set the columns where it is used. */
export function TileGrid({ className, ...props }: ComponentProps<"ul">) {
  return <ul role="list" className={cn("grid gap-4 sm:gap-6", className)} {...props} />;
}

/** Clips a preview to a rounded card with a hairline edge. */
export function TileFrame({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("landing-tile-frame", className)} {...props} />;
}
