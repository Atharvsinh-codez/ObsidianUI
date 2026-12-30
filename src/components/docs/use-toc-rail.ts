"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import type { TocRailState } from "./toc-rail";

/** Tracks the heading being read and measures the rail beside the table of contents. */
export function useTocRail(workspaceRef: RefObject<HTMLDivElement | null>, pathname: string, content: ReactNode) {
  const [tocRail, setTocRail] = useState<TocRailState | null>(null);

  useEffect(() => {
    const workspace = workspaceRef.current;
    if (!workspace) return;
    const entries = Array.from(workspace.querySelectorAll<HTMLAnchorElement>('.nextra-toc a[href^="#"]')).flatMap(link => {
      let id;
      try { id = decodeURIComponent(link.hash.slice(1)); } catch { return []; }
      const heading = document.getElementById(id);
      return heading ? [{ link, heading, depth: Number(heading.tagName.slice(1)) || 2 }] : [];
    });
    if (!entries.length) {
      const clearFrame = requestAnimationFrame(() => setTocRail(null));
      return () => cancelAnimationFrame(clearFrame);
    }
    const list = entries[0].link.closest("ul");
    const minDepth = Math.min(...entries.map(entry => entry.depth));
    for (const entry of entries) {
      entry.link.style.setProperty('--toc-indent', `${(entry.depth - minDepth) * 12}px`);
    }
    let frame = 0;
    let needsMeasurement = true;
    let geometry: Omit<TocRailState, 'distance'> | null = null;
    let centerDistances: number[] = [];

    // Use each link's real box, including wrapping, rather than a fixed row height.
    const measureRail = () => {
      needsMeasurement = false;
      if (!list || !list.isConnected) return;
      const origin = list.getBoundingClientRect();
      const rows = entries.map(({ link, depth }) => {
        const rect = link.getBoundingClientRect();
        return { x: 5 + (depth - minDepth) * 12, top: rect.top - origin.top + list.scrollTop, height: rect.height };
      });
      if (!rows.some(row => row.height > 0)) return;
      const points: string[] = [];
      let x = rows[0].x;
      let y = Math.max(0, rows[0].top - 8);
      let length = 0;
      centerDistances = [];
      points.push(`M ${x} ${y}`);
      const lineTo = (nextX: number, nextY: number) => {
        length += Math.hypot(nextX - x, nextY - y);
        points.push(`L ${nextX} ${nextY}`);
        x = nextX;
        y = nextY;
      };
      rows.forEach((row, index) => {
        const center = row.top + row.height / 2;
        lineTo(row.x, center);
        centerDistances.push(length);
        const next = rows[index + 1];
        if (next) {
          lineTo(row.x, row.top + row.height);
          if (next.x !== row.x) lineTo(next.x, next.top);
        }
      });
      geometry = { container: list, path: points.join(' '), length, height: y + 4, endX: x, endY: y };
    };

    const updateActiveHeading = () => {
      frame = 0;
      if (needsMeasurement) measureRail();
      const toolbarBottom = workspace.querySelector('.docs-toolbar')?.getBoundingClientRect().bottom ?? 0;
      const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      let active = entries[0];
      for (const entry of entries) {
        const scrollMargin = parseFloat(getComputedStyle(entry.heading).scrollMarginTop) || 0;
        const readingLine = Math.max(toolbarBottom + 24, scrollMargin + scrollPadding) + 4;
        if (entry.heading.getBoundingClientRect().top <= readingLine) active = entry;
      }
      const pageHeight = document.documentElement.scrollHeight;
      if (pageHeight > window.innerHeight && window.scrollY + window.innerHeight >= pageHeight - 2) {
        active = entries[entries.length - 1];
      }
      if (geometry) {
        const next = { ...geometry, distance: centerDistances[entries.indexOf(active)] ?? 0 };
        setTocRail(previous => previous?.container === next.container && previous.path === next.path && previous.distance === next.distance ? previous : next);
      }
      for (const entry of entries) {
        if (entry === active) entry.link.setAttribute('aria-current', 'location');
        else entry.link.removeAttribute('aria-current');
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveHeading);
    };
    const scheduleMeasure = () => {
      needsMeasurement = true;
      scheduleUpdate();
    };
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleMeasure);
    window.addEventListener('hashchange', scheduleUpdate);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleMeasure);
    resizeObserver?.observe(workspace);
    if (list) resizeObserver?.observe(list);
    entries.forEach(({ link }) => resizeObserver?.observe(link));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('hashchange', scheduleUpdate);
      resizeObserver?.disconnect();
      entries.forEach(({ link }) => {
        link.removeAttribute('aria-current');
        link.style.removeProperty('--toc-indent');
      });
    };
  }, [workspaceRef, pathname, content]);

  return tocRail;
}
