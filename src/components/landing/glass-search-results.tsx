"use client";

import { CornerDownLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { CommandEntry } from "@/components/site/command-entries";
import { GlassLayers, glassFade } from "@/components/site/liquid-glass";
import { GlassIcon, MatchedText, SelectionDrop } from "@/components/site/search-parts";
import { cn } from "@/lib/utils";

export const optionId = (listId: string, index: number) => `${listId}-${index}`;

/** The sheet of glass under the hero search. It grows out of the field it belongs to. */
export function GlassSearchResults({ listId, results, query, selectedIndex, openUp, space, onSelect, onHighlight, className }: {
  listId: string;
  results: CommandEntry[];
  query: string;
  selectedIndex: number;
  openUp: boolean;
  /** Room in px before the list has to scroll. */
  space: number;
  onSelect: (href: string) => void;
  onHighlight: (index: number) => void;
  className?: string;
}) {
  const still = useReducedMotion();
  // A full transform string runs on the compositor, so the motion stays smooth while the page is busy.
  const tucked = still ? "none" : `translateY(${openUp ? 14 : -14}px) scale(0.95, 0.78)`;

  return (
    <motion.div
      variants={{
        hidden: { transform: tucked, transition: { duration: 0.14, ease: "easeIn" } },
        shown: { transform: still ? "none" : "translateY(0px) scale(1, 1)", transition: still ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.26 } },
      }}
      initial="hidden"
      animate="shown"
      exit="hidden"
      className={cn("liquid-glass search-glass-panel", openUp ? "origin-bottom" : "origin-top", className)}
    >
      <GlassLayers />
      <motion.div
        variants={glassFade}
        id={listId}
        role="listbox"
        aria-label="Matching components"
        className="flex scrollbar-none flex-col gap-0.5 overflow-y-auto p-3"
        style={{ maxHeight: Math.min(292, space) }}
      >
        <SelectionDrop />
        {results.map((entry, index) => (
          <div
            key={entry.href}
            id={optionId(listId, index)}
            role="option"
            aria-selected={selectedIndex === index}
            onPointerDown={event => event.preventDefault()}
            onClick={() => onSelect(entry.href)}
            onMouseEnter={() => onHighlight(index)}
            className="group relative flex h-12 shrink-0 cursor-pointer items-center gap-3 pr-4 pl-2 text-left text-sm font-medium"
          >
            <GlassIcon icon={entry.icon} />
            <span className="flex-1 truncate"><MatchedText text={entry.name} search={query} /></span>
            <CornerDownLeft aria-hidden="true" className="size-4 opacity-0 group-aria-selected:opacity-70" />
          </div>
        ))}
        {results.length ? null : (
          <p role="status" className="px-4 py-3 text-center text-sm font-medium wrap-anywhere">
            No components found for &ldquo;{query}&rdquo;. Try another name.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
