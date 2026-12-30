"use client";

import type { ReactNode } from "react";
import { Terminal } from "lucide-react";
import { CopyButton } from "./animated-copy-icon";
import { CodeCard, CodeCardBody, CodeCardHeader } from "./code-card";
import { CodeCardContext, CodeCardCopyContext } from "./code-card-context";
import { RegistrySource } from "./registry-source";
import { getCodeToCopy, useCopy } from "./use-copy";
import { cn } from "@/lib/utils";

export { CodeBlock } from "./code-block";

interface DependenciesProps {
    step?: number;
    title?: string;
    children?: ReactNode;
    copyText?: string;
    id?: string;
    source?: string;
    className?: string;
}

export function Dependencies({ step, title, children, copyText, id, source, className }: DependenciesProps) {
    const { hasCopied, status, copy } = useCopy();
    const textToCopy = copyText ?? getCodeToCopy(children);

    return (
        <CodeCard id={id} className={cn("mb-6 scroll-mt-24", className)}>
            <span className="sr-only" role="status">{status}</span>
            <CodeCardHeader className="px-2">
                <div className="flex min-w-0 items-center gap-2">
                    {step !== undefined
                        ? <span className="flex size-5 shrink-0 items-center justify-center rounded border border-border bg-background font-mono text-xs text-muted-foreground tabular-nums">{step}</span>
                        : <Terminal aria-hidden="true" className="size-3.5 text-muted-foreground" />}
                    {title && <h3 className="m-0 text-sm/relaxed font-medium text-foreground">{title}</h3>}
                </div>
                {textToCopy && (
                    <CopyButton
                        copied={hasCopied}
                        onClick={() => copy(textToCopy, {
                            eventName: "source_code_copied",
                            properties: { context: "dependencies", title: title ?? "Dependencies" },
                        })}
                        aria-label="Copy code"
                    />
                )}
            </CodeCardHeader>
            <CodeCardBody>
                <CodeCardContext value={true}>
                    <CodeCardCopyContext value={Boolean(textToCopy)}>
                        <div className="text-sm/relaxed text-muted-foreground">{children}</div>
                    </CodeCardCopyContext>
                    {source && <RegistrySource key={source} componentName={source} />}
                </CodeCardContext>
            </CodeCardBody>
        </CodeCard>
    );
}
