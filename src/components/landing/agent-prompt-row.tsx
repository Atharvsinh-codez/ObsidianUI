"use client";

import { ChatGPTIcon, ClaudeIcon } from "@/components/docs/assistant-icons";
import { AnimatedCopyIcon } from "@/components/docs/animated-copy-icon";
import { useCopy } from "@/components/docs/use-copy";
import { componentLinks } from "@/components/site/component-links";
import { cn } from "@/lib/utils";
import { CopyStatus } from "./copy-status";
import { SoftButton, SoftLabel, SoftSwap } from "./soft-button";

const prompt = [
  "Help me build an interface with ObsidianUI, an open-source library of animated React components.",
  "",
  "Read the instructions first: https://www.obsidianui.dev/agent-instructions.md",
  "",
  `Components: ${componentLinks.map(link => link.name).join(", ")}`,
  "",
  "Ask me what I want to build, then pick the components that fit, install them, and put the page together. The source is copied into my project, so edit it freely.",
].join("\n");

const assistants = [
  { name: "Claude", Icon: ClaudeIcon, href: `https://claude.ai/new?q=${encodeURIComponent(prompt)}` },
  { name: "ChatGPT", Icon: ChatGPTIcon, href: `https://chatgpt.com/?q=${encodeURIComponent(prompt)}` },
];

/** Hands an AI assistant a prompt that points at the published agent instructions. */
export function AgentPromptRow({ className }: { className?: string }) {
  const { copy, hasCopied, status } = useCopy();

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {assistants.map(({ name, Icon, href }) => (
        <SoftButton key={name} asChild>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon />
            <SoftLabel>{`Open in ${name}`}</SoftLabel>
          </a>
        </SoftButton>
      ))}
      <SoftButton quiet onClick={() => copy(prompt)}>
        <AnimatedCopyIcon copied={hasCopied} />
        <SoftSwap active={hasCopied} from="Copy prompt" to="Copied" />
      </SoftButton>
      <CopyStatus status={status} className="landing-copy basis-full text-base" />
    </div>
  );
}
