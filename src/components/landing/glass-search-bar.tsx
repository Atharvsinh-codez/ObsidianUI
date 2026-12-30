"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { componentEntries, scoreCommand } from "@/components/site/command-entries";
import { GlassLayers } from "@/components/site/liquid-glass";
import { GlassKey } from "@/components/site/search-parts";
import { cn } from "@/lib/utils";
import { GlassSearchResults, optionId } from "./glass-search-results";
import "./glass-search-bar.css";

// Room taken by the sticky header, and by the gap around the results.
const HEADER_HEIGHT = 64;
const PANEL_GAP = 24;
const FULL_LIST_HEIGHT = 220;

function findComponents(query: string) {
  if (!query.trim()) return componentEntries.slice(0, 4);
  return componentEntries
    .map(entry => ({ entry, score: scoreCommand("", query, [entry.name, entry.hint]) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ entry }) => entry);
}

export default function GlassSearchBar({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [placement, setPlacement] = useState({ openUp: false, space: 280 });
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const listId = `${inputId}-results`;
  const results = useMemo(() => findComponents(query), [query]);

  useEffect(() => {
    const focusOnShortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "/" || !inputRef.current?.getClientRects().length) return;
      event.preventDefault();
      inputRef.current.focus();
    };
    window.addEventListener("keydown", focusOnShortcut);
    return () => window.removeEventListener("keydown", focusOnShortcut);
  }, []);

  const openResults = () => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom - PANEL_GAP;
      const above = rect.top - HEADER_HEIGHT - PANEL_GAP;
      // A touch keyboard covers whatever sits below the field, and it opens after this measurement.
      const touchKeyboard = window.matchMedia?.("(pointer: coarse)")?.matches && above >= FULL_LIST_HEIGHT;
      const openUp = touchKeyboard || (below < FULL_LIST_HEIGHT && above > below);
      setPlacement({ openUp, space: Math.max(120, openUp ? above : below) });
    }
    setOpen(true);
  };

  const visit = (href: string) => {
    router.push(href);
    setOpen(false);
  };

  const moveSelection = (step: number) => {
    if (!results.length) return;
    const next = (selectedIndex + step + results.length) % results.length;
    setSelectedIndex(next);
    document.getElementById(optionId(listId, next))?.scrollIntoView?.({ block: "nearest" });
  };

  const handleKeyDown = (event: ReactKeyboardEvent) => {
    if (!open || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveSelection(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[selectedIndex]) visit(results[selectedIndex].href);
    } else if (event.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const focusInput = (event: PointerEvent) => {
    if (event.target === inputRef.current) return;
    event.preventDefault();
    inputRef.current?.focus();
  };

  return (
    <div ref={rootRef} data-slot="component-search" className={cn("relative z-50", className)}>
      <div className="liquid-glass search-glass-field" onPointerDown={focusInput}>
        <GlassLayers />
        <div data-slot="search-core" className="flex h-14 items-center">
          <Search aria-hidden="true" className="size-5 shrink-0" />
          <label htmlFor={inputId} className="sr-only">Search components</label>
          <input
            id={inputId}
            ref={inputRef}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-activedescendant={open && results[selectedIndex] ? optionId(listId, selectedIndex) : undefined}
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search components..."
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none sm:text-[0.9375rem]"
            onFocus={openResults}
            onBlur={() => setOpen(false)}
            onKeyDown={handleKeyDown}
          />
          <span data-slot="search-shortcut" aria-hidden="true" className="flex gap-1">
            <GlassKey>⌘</GlassKey>
            <GlassKey>/</GlassKey>
          </span>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <GlassSearchResults
            listId={listId}
            results={results}
            query={query}
            selectedIndex={selectedIndex}
            openUp={placement.openUp}
            space={placement.space}
            onSelect={visit}
            onHighlight={setSelectedIndex}
            className={cn("inset-x-0 z-60", placement.openUp ? "bottom-full mb-2.5" : "top-full mt-2.5")}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
