"use client";

import { motion, type Variants } from "motion/react";
import "./liquid-glass.css";

/**
 * Fades one layer of a glass panel. Put it on each layer and on the content, never on the panel:
 * opacity on a parent stops `backdrop-filter` inside it from seeing the page.
 */
export const glassFade: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.14 } },
  shown: { opacity: 1, transition: { duration: 0.18 } },
};

/**
 * The material behind the content of a `.liquid-glass` element: a clear thick edge, a frosted middle
 * and a lit rim. Render it as the first child.
 *
 * It bends light with gradients and native blur only. An SVG displacement filter looks closer to real
 * glass but reruns over the whole panel each time anything behind it moves, which cost 100 fps here.
 */
export function GlassLayers() {
  return (
    <>
      <motion.span variants={glassFade} aria-hidden="true" className="glass-layer glass-edge" />
      <motion.span variants={glassFade} aria-hidden="true" className="glass-layer glass-frost" />
      <motion.span variants={glassFade} aria-hidden="true" className="glass-layer glass-rim" />
    </>
  );
}
