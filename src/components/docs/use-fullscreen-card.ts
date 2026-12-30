"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { animate, useReducedMotion, type Transition } from "motion/react";

type FullscreenPhase = "idle" | "expanding" | "expanded" | "collapsing";

export const FULLSCREEN_SPRING: Transition = { type: "spring", visualDuration: 0.5, bounce: 0.12 };
const MINIMIZE_SPRING: Transition = { type: "spring", visualDuration: 0.42, bounce: 0.04 };
const FULLSCREEN_STYLE_PROPERTIES = ["position", "z-index", "margin", "top", "left", "right", "bottom", "width", "height", "border-radius"];
const TABBABLE = ["a[href]", "button:not([disabled])", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", "[tabindex]"]
    .map((selector) => `${selector}:not([tabindex="-1"])`)
    .join(",");

function pinCard(card: HTMLElement, rect: DOMRect) {
    Object.assign(card.style, {
        position: "fixed",
        zIndex: "45",
        margin: "0",
        top: `${rect.top}px`,
        left: `${rect.left}px`,
        right: "auto",
        bottom: "auto",
        width: `${rect.width}px`,
        height: `${rect.height}px`,
    });
}

/** Grows a card from its place in the page to the full screen and back. */
export function useFullscreenCard() {
    const reduce = useReducedMotion();
    const [phase, setPhase] = useState<FullscreenPhase>("idle");
    const [slotHeight, setSlotHeight] = useState<number>();
    const phaseRef = useRef(phase);
    const cardRef = useRef<HTMLDivElement>(null);
    const slotRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);
    const startRectRef = useRef<DOMRect | null>(null);
    const restRadiusRef = useRef(12);
    const isOpen = phase === "expanding" || phase === "expanded";
    const isLifted = phase !== "idle";

    useEffect(() => {
        phaseRef.current = phase;
    }, [phase]);

    const openFullscreen = useCallback(() => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        if (phaseRef.current === "idle") {
            restRadiusRef.current = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0;
            setSlotHeight(rect.height);
        }
        startRectRef.current = rect;
        setPhase("expanding");
    }, []);

    const minimize = useCallback(() => {
        const card = cardRef.current;
        if (!card || phaseRef.current === "idle" || phaseRef.current === "collapsing") return;
        startRectRef.current = card.getBoundingClientRect();
        setPhase("collapsing");
    }, []);

    // Locks page scroll while the preview covers it; a stable gutter stops the page from shifting when the scrollbar hides.
    useLayoutEffect(() => {
        if (!isLifted) return;
        const root = document.documentElement;
        const previous = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter };
        if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
        root.style.overflow = "hidden";
        return () => {
            root.style.overflow = previous.overflow;
            root.style.scrollbarGutter = previous.gutter;
        };
    }, [isLifted]);

    // Sizes animate instead of scale, so the preview reflows like a resized window rather than stretching.
    useLayoutEffect(() => {
        const card = cardRef.current;
        const from = startRectRef.current;
        if (!card || !from || (phase !== "expanding" && phase !== "collapsing")) return;
        const target = phase === "expanding" ? backdropRef.current : slotRef.current;
        if (!target) return;
        const currentRadius = card.style.borderRadius ? parseFloat(card.style.borderRadius) : restRadiusRef.current;
        pinCard(card, from);
        const to = target.getBoundingClientRect();
        const controls = animate(
            card,
            {
                top: [from.top, to.top],
                left: [from.left, to.left],
                width: [from.width, to.width],
                height: [from.height, to.height],
                borderRadius: [currentRadius, phase === "expanding" ? 0 : restRadiusRef.current],
            },
            reduce ? { duration: 0 } : phase === "expanding" ? FULLSCREEN_SPRING : MINIMIZE_SPRING,
        );
        let active = true;
        controls.then(() => {
            if (!active) return;
            if (phase === "expanding") {
                // Inset sizing keeps the preview full screen when the viewport resizes or a mobile toolbar moves.
                Object.assign(card.style, { top: "0", left: "0", right: "0", bottom: "0", width: "auto", height: "auto" });
                setPhase("expanded");
            } else {
                setPhase("idle");
            }
        });
        return () => {
            active = false;
            controls.stop();
        };
    }, [phase, reduce]);

    // Runs before paint, so the card returns to the page flow in the same frame its layout classes revert.
    useLayoutEffect(() => {
        const card = cardRef.current;
        if (phase !== "idle" || !card) return;
        for (const property of FULLSCREEN_STYLE_PROPERTIES) card.style.removeProperty(property);
    }, [phase]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            // Open menus inside the preview mark Escape as handled when they close.
            if (event.key === "Escape" && !event.defaultPrevented) minimize();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, minimize]);

    const keepFocusInside = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!isLifted || event.key !== "Tab" || event.defaultPrevented || !card || !card.contains(event.target as Node)) return;
        const items = Array.from(card.querySelectorAll<HTMLElement>(TABBABLE)).filter((item) => item.getClientRects().length > 0);
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return { cardRef, slotRef, backdropRef, slotHeight, isOpen, isLifted, open: openFullscreen, minimize, keepFocusInside };
}
