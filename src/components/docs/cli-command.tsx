"use client";

import { useId, useState, type ComponentType, type SVGProps } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { CopyButton } from "./animated-copy-icon";
import { CodeCard, CodeCardBody, CodeCardHeader } from "./code-card";
import { BunIcon, NpmIcon, PnpmIcon, YarnIcon } from "./package-manager-icons";
import { UnderlineTabsTrigger } from "./underline-tabs-trigger";
import { useCopy } from "./use-copy";

const packageManagers: { name: string; runner: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
    { name: "npm", runner: "npx", Icon: NpmIcon },
    { name: "pnpm", runner: "pnpm dlx", Icon: PnpmIcon },
    { name: "bun", runner: "bunx", Icon: BunIcon },
    { name: "yarn", runner: "yarn dlx", Icon: YarnIcon },
];

export function CLICommand({ componentName, className }: { componentName: string; className?: string }) {
    const [active, setActive] = useState(packageManagers[0]);
    const { hasCopied, status, copy } = useCopy();
    const reduce = useReducedMotion();
    const tabId = useId();
    const transition = { duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] as const };
    const commandFor = (runner: string) => `${runner} shadcn@latest add "https://www.obsidianui.dev/r/${componentName}.json"`;

    return (
        <CodeCard className={className}>
            <Tabs value={active.name} onValueChange={name => setActive(packageManagers.find(manager => manager.name === name) ?? packageManagers[0])} className="min-w-0 gap-0">
                <span className="sr-only" role="status">{status}</span>
                <CodeCardHeader className="gap-1 px-1">
                    <TabsList aria-label="Package manager" className="h-8 gap-0 rounded-none bg-transparent p-0">
                        {packageManagers.map(({ name, Icon }) => (
                            <UnderlineTabsTrigger key={name} value={name} active={active.name === name} underlineId={`${tabId}-underline`} transition={transition} className="group/manager">
                                <Icon className="size-3.5 transition-transform duration-150 motion-safe:group-hover/manager:-translate-y-0.5 motion-reduce:transition-none" />
                                {name}
                            </UnderlineTabsTrigger>
                        ))}
                    </TabsList>
                    <CopyButton
                        copied={hasCopied}
                        onClick={() => copy(commandFor(active.runner), {
                            eventName: "install_command_copied",
                            properties: { component_name: componentName, package_manager: active.name },
                        })}
                        aria-label="Copy command"
                        className="size-8 rounded-md"
                    />
                </CodeCardHeader>
                <CodeCardBody className="obsidianui-cli-code-scroll overflow-x-auto p-3">
                    {packageManagers.map(({ name, runner }) => (
                        <TabsContent key={name} value={name} className="font-mono text-[13px] leading-relaxed text-muted-foreground">
                            <motion.code className="block font-mono whitespace-nowrap" initial={reduce ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={transition}>{commandFor(runner)}</motion.code>
                        </TabsContent>
                    ))}
                </CodeCardBody>
            </Tabs>
        </CodeCard>
    );
}
