"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

export type TocRailState = {
  container: HTMLUListElement;
  path: string;
  length: number;
  distance: number;
  height: number;
  endX: number;
  endY: number;
};

const RAIL_EASE = [0.22, 1, 0.36, 1] as const;

export function TocRail({ path, length, distance, height, endX, endY }: TocRailState) {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(distance);
  const offsetDistance = useTransform(progress, value => `${value}px`);
  const dashOffset = useTransform(progress, value => Math.max(0, length - value));

  useEffect(() => {
    if (reduceMotion) {
      progress.set(distance);
      return;
    }
    const animation = animate(progress, distance, { duration: 0.25, ease: RAIL_EASE });
    return () => animation.stop();
  }, [distance, progress, reduceMotion]);

  return (
    <li className="docs-toc-rail" role="presentation" aria-hidden="true" style={{ height }}>
      <svg width="100%" height={height} fill="none" aria-hidden="true">
        <path className="docs-toc-track" d={path} strokeWidth="1" strokeLinejoin="round" />
        <motion.path className="docs-toc-progress" d={path} strokeWidth="1" strokeLinejoin="round" strokeDasharray={length} style={{ strokeDashoffset: dashOffset }} />
        <circle className="docs-toc-end" cx={endX} cy={endY} r="2" />
      </svg>
      <motion.span className="docs-toc-marker" style={{ offsetPath: `path('${path}')`, offsetDistance, offsetRotate: "0deg", rotate: 45 }} />
    </li>
  );
}
