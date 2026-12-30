import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Centered two-tone title, matching the hero: the first line in ink, the second muted. */
export function SectionHeading({ id, children, muted, className }: {
  id: string;
  children: ReactNode;
  muted: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "landing-title mx-auto max-w-3xl text-center text-[1.875rem] leading-[1.12] font-medium tracking-[-0.04em] sm:text-[2.75rem]",
        className,
      )}
    >
      {children} <span className="landing-title-muted block">{muted}</span>
    </h2>
  );
}

/** Splits a line into words that come into focus one after another inside `<Reveal effect="words">`. */
export function UnveilWords({ text, from = 0 }: { text: string; /** Position of the first word in the sequence. */ from?: number }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index ? " " : null}
      <span className="landing-unveil-word" style={{ "--word": from + index } as CSSProperties}>{word}</span>
    </span>
  ));
}
