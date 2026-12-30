"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { FileCode2 } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { CopyButton } from "@/components/docs/animated-copy-icon";
import { useCopy } from "@/components/docs/use-copy";
import { cn } from "@/lib/utils";
import { CopyStatus } from "./copy-status";
import "./install-demo.css";

/* Mirrors the files each registry item writes. */
const examples = [
  { slug: "active-sessions", name: "Active Sessions", files: ["active-sessions.tsx", "active-sessions.css"] },
  { slug: "status-bars", name: "Status Bars", files: ["status-bars.tsx", "status-bars.css"] },
  { slug: "flip-text", name: "Flip Text", files: ["flip-text.tsx"] },
];

/** Pick a component to see its install command and the files it adds to a project. */
export function InstallDemo({ className }: { className?: string }) {
  const [selected, setSelected] = useState(0);
  const { copy, hasCopied, status } = useCopy();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const pillId = useId();
  const example = examples[selected];
  const command = `npx shadcn@latest add "https://www.obsidianui.dev/r/${example.slug}.json"`;
  const files = [...example.files.map(file => `components/block/${file}`), "lib/utils.ts"];

  return (
    <div ref={ref} className={cn("install-demo", className)} data-inview={inView}>
      <div role="group" aria-label="Component to install" className="install-demo-picker">
        {examples.map(({ slug, name }, index) => (
          <button key={slug} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {index === selected ? (
              <motion.span
                layoutId={pillId}
                className="install-demo-pill"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0.12 }}
              />
            ) : null}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>

      <div className="install-demo-command">
        <code>{command}</code>
        <CopyButton copied={hasCopied} aria-label="Copy install command" onClick={() => copy(command)} />
      </div>
      <CopyStatus status={status} className="install-demo-note" />

      <p className="install-demo-note">Added to your project</p>
      <ul key={example.slug} role="list" className="install-demo-files">
        {files.map((file, index) => (
          <li key={file} style={{ "--row": index } as CSSProperties}>
            <FileCode2 aria-hidden="true" />
            <span>{file}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
