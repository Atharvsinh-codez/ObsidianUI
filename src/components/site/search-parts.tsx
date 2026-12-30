"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

/** One drop of glass that slides to the selected option. Render it first inside the positioned list. */
export function SelectionDrop({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const drop = ref.current;
    const list = drop?.parentElement;
    if (!drop || !list) return;

    const place = () => {
      const option = list.querySelector<HTMLElement>('[role="option"][aria-selected="true"]');
      drop.dataset.shown = String(Boolean(option));
      if (!option) return;
      drop.style.height = `${option.offsetHeight}px`;
      drop.style.transform = `translateY(${option.offsetTop}px)`;
    };

    place();
    const observer = new MutationObserver(place);
    observer.observe(list, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected", "hidden"] });
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} aria-hidden="true" className={cn("glass-drop", className)} />;
}

/** Underlines the part of a name that was typed. */
export function MatchedText({ text, search }: { text: string; search: string }) {
  const query = search.trim();
  const start = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (start < 0) return text;
  const end = start + query.length;
  return <>{text.slice(0, start)}<mark className="glass-match">{text.slice(start, end)}</mark>{text.slice(end)}</>;
}

export function GlassIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return <span className={cn("glass-icon", className)}><Icon aria-hidden="true" /></span>;
}

export function GlassKey({ className, ...props }: ComponentProps<typeof Kbd>) {
  return <Kbd className={cn("glass-key", className)} {...props} />;
}
