"use client";

// Adapted from EvilCharts' docs-copy-button. See THIRD_PARTY_NOTICES.md.
import type { ComponentType, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AnimatedCopyIcon } from "@/components/docs/animated-copy-icon";
import { ChatGPTIcon, ClaudeIcon, MarkdownIcon, SciraIcon, V0Icon } from "@/components/docs/assistant-icons";
import { useCopy } from "@/components/docs/use-copy";
import { cn } from "@/lib/utils";
import "./docs-copy-page.css";

const assistants = [
  { name: "v0", url: "https://v0.dev", icon: V0Icon },
  { name: "ChatGPT", url: "https://chatgpt.com", icon: ChatGPTIcon },
  { name: "Claude", url: "https://claude.ai/new", icon: ClaudeIcon },
  { name: "Scira", url: "https://scira.ai/", icon: SciraIcon },
];

function getPromptUrl(baseURL: string, url: string) {
  const prompt = `I’m looking at this ObsidianUI documentation: ${url}.
Help me understand how to use it. Be ready to explain concepts, give examples, or help debug based on it.
  `;
  return `${baseURL}?q=${encodeURIComponent(prompt)}`;
}

function PageActionLink({ href, icon: Icon, children }: { href: string; icon: ComponentType; children: ReactNode }) {
  return (
    <DropdownMenuItem asChild className="docs-page-menu-item">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Icon />
        <span>{children}</span>
      </a>
    </DropdownMenuItem>
  );
}

export function DocsCopyPage({ sourceCode, pathname }: { sourceCode: string; pathname: string }) {
  const { copy, hasCopied, status } = useCopy();
  const reduceMotion = useReducedMotion();
  const canonicalUrl = `https://www.obsidianui.dev${pathname}`;

  return (
    <div className="docs-page-actions">
      <div className="docs-page-copy-group">
        <Button asChild variant="secondary" size="sm" className="docs-page-copy-button" aria-label="Copy page" onClick={() => copy(sourceCode, {
          eventName: "docs_page_copied",
          properties: { path: pathname },
        })}>
          <motion.button whileTap={reduceMotion ? undefined : { scale: 0.96 }} transition={{ duration: 0.15 }}>
            <AnimatedCopyIcon copied={hasCopied} />
            <span className="docs-page-copy-label" aria-hidden="true">
              <span className={cn("docs-page-copy-idle", hasCopied && "is-hidden")}>Copy Page</span>
              <span className={cn("docs-page-copy-success", hasCopied && "is-visible")}>Copied</span>
            </span>
          </motion.button>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" aria-label="Open page actions" className="docs-page-menu-trigger">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4"><path fill="currentColor" d="M3 6l5 5 5-5H3z" /></svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={4} className="docs-page-menu obsidian-docs" aria-label="Page actions">
            <PageActionLink href={`/api${pathname}/markdown`} icon={MarkdownIcon}>View as Markdown</PageActionLink>
            {assistants.map(({ name, url, icon }) => (
              <PageActionLink key={name} href={getPromptUrl(url, canonicalUrl)} icon={icon}>Open in {name}</PageActionLink>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <span role="status" className={cn("docs-page-copy-status", !status.startsWith("Unable") && "sr-only")}>{status}</span>
    </div>
  );
}
