"use client";

import { motion, type Transition } from "motion/react";

export function FullscreenIcon({ open, transition }: { open: boolean; transition: Transition }) {
    const pivot = { transformBox: "fill-box", transformOrigin: "center" } as const;
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
            <motion.rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" opacity={0.3} style={pivot} animate={{ scale: open ? 0.86 : 1 }} transition={transition} />
            <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <motion.g style={pivot} animate={{ rotate: open ? 180 : 0 }} transition={transition}>
                    <path d="M14 7h3v3" />
                    <path d="m17 7-3.5 3.5" />
                </motion.g>
                <motion.g style={pivot} animate={{ rotate: open ? 180 : 0 }} transition={transition}>
                    <path d="M10 17H7v-3" />
                    <path d="m7 17 3.5-3.5" />
                </motion.g>
            </g>
        </svg>
    );
}
