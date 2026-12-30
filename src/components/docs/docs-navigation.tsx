"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { documentationEntries } from "@/content/_meta";
import { cn } from "@/lib/utils";
import { useNewComponentVisits } from "./use-new-component-visits";
import "./new-component-dot.css";

type NavItem = { title: string; href: string };
type NavGroup = { title: string; items: NavItem[] };

const sections: NavItem[] = [
  // /docs only redirects here, so this links to the page directly.
  { title: "Introduction", href: "/docs/installation" },
  { title: "Components", href: "/components" },
];

const groups: NavGroup[] = [];
for (const [slug, entry] of documentationEntries) {
  if (typeof entry === "object" && entry.type === "separator") {
    groups.push({ title: entry.title === "Installation" ? "Get started" : entry.title, items: [] });
  } else if (typeof entry === "string") {
    groups.at(-1)?.items.push({ title: entry, href: `/docs/${slug}` });
  }
}

export const docsPages = groups.flatMap(group => group.items);

/** Brings the open page's link into view when the list is taller than the sidebar. */
function useVisibleActiveLink(navRef: RefObject<HTMLElement | null>, pathname: string) {
  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const list = navRef.current?.parentElement;
    if (!link || !list) return;
    const linkBox = link.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    const fade = parseFloat(getComputedStyle(list).paddingBottom) || 0;
    if (linkBox.top >= listBox.top && linkBox.bottom <= listBox.bottom - fade) return;
    list.scrollTo({ top: list.scrollTop + linkBox.top - listBox.top - list.clientHeight / 2, behavior: "instant" });
  }, [navRef, pathname]);
}

export function DocsNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { isNew, markSeen } = useNewComponentVisits();
  const navRef = useRef<HTMLElement>(null);
  useVisibleActiveLink(navRef, pathname);
  return (
    <nav ref={navRef} className="docs-navigation" aria-label="Documentation">
      {[{ title: "Sections", items: sections }, ...groups].map((group, index) => (
        <section key={group.title} className="docs-nav-group" style={{ "--docs-group-index": Math.min(index, 3) } as CSSProperties}>
          <h2 className="docs-nav-label">{group.title}</h2>
          <ul>
            {group.items.map(item => {
              // "Introduction" opens a page that has its own link below, and only that link is highlighted.
              const active = pathname === item.href && group.items !== sections;
              const unread = isNew(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    onClick={event => {
                      if (event.defaultPrevented) return;
                      markSeen(item.href);
                      onNavigate?.();
                    }}
                    onAuxClick={event => {
                      if (event.button === 1 && !event.defaultPrevented) markSeen(item.href);
                    }}
                    aria-current={active ? "page" : undefined}
                    aria-label={unread ? `${item.title}, new component` : undefined}
                    data-new={unread}
                    className={cn("docs-nav-link", active && "is-active")}
                  >
                    <span className="docs-nav-pill">
                      <span className="docs-nav-title">{item.title}</span>
                      <span className="docs-nav-new-indicator t-badge" data-open={unread} aria-hidden="true">
                        <span className="docs-nav-new-dot t-badge-dot" data-visible={unread} />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}
