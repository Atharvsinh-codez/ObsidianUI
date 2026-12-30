import Link from "next/link";
import { repositoryUrl } from "@/lib/repository";
import { AgentPromptRow } from "./agent-prompt-row";
import { ArrowSwap } from "./arrow-swap";
import { InstallDemo } from "./install-demo";
import { LandingSection } from "./landing-section";
import { Panel, PanelCopy, PanelTitle } from "./panel";
import { SoftButton, SoftLabel } from "./soft-button";

const agentLinks = [
  { label: "llms.txt", href: "/llms.txt" },
  { label: "Agent instructions", href: "/agent-instructions.md" },
  { label: "MCP setup", href: "/docs/cli" },
];

export function OpenSourceSection() {
  return (
    <LandingSection id="open-source-title" title="The code is yours." muted="Change anything you like.">
      <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-2">
        <InstallPanel />
        <AssistantPanel />
        <RepositoryPanel />
      </div>
    </LandingSection>
  );
}

function InstallPanel() {
  return (
    <Panel className="grid gap-8 lg:col-span-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
      <div>
        <PanelTitle size="lg">Install it with one command.</PanelTitle>
        <PanelCopy className="mt-4 max-w-[38ch]">
          The real source files land in your project. Change the colors, slow down an animation, or delete the parts
          you don&apos;t need.
        </PanelCopy>
        <PanelCopy className="mt-4 max-w-[38ch]">Prefer to paste? Every component page lists its full source.</PanelCopy>
      </div>
      <InstallDemo />
    </Panel>
  );
}

function AssistantPanel() {
  return (
    <Panel className="flex flex-col justify-between gap-8">
      <div>
        <PanelTitle>Let your assistant build with it.</PanelTitle>
        <PanelCopy className="mt-2">Open a chat that already knows the library, then describe the page you want.</PanelCopy>
        <ul role="list" className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {agentLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                data-arrow-swap=""
                className="relative inline-flex items-center gap-1 rounded-[4px] text-base text-(--landing-heading) no-underline before:absolute before:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ring"
              >
                {link.label}
                <ArrowSwap className="arrow-swap-sm landing-copy" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <AgentPromptRow />
    </Panel>
  );
}

function RepositoryPanel() {
  return (
    <Panel delay={90} className="flex flex-col justify-between gap-8">
      <div>
        <PanelTitle>Built in the open by Atharv.</PanelTitle>
        <PanelCopy className="mt-2">
          ObsidianUI is made with React, TypeScript, and Tailwind CSS. It is free under the MIT license, and you
          don&apos;t need an account.
        </PanelCopy>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SoftButton asChild>
          <a href={repositoryUrl} target="_blank" rel="noreferrer"><SoftLabel>View on GitHub</SoftLabel></a>
        </SoftButton>
        <SoftButton quiet asChild>
          <Link href="/docs"><SoftLabel>Read the docs</SoftLabel></Link>
        </SoftButton>
      </div>
    </Panel>
  );
}
