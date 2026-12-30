"use client";

import { useRef, type ComponentProps } from "react";
import { Pre } from "nextra/mdx-components/pre/index";
import { CopyButton } from "./animated-copy-icon";
import { CodeCard, CodeCardHeader, CodeCardTitle } from "./code-card";
import { useCodeCard } from "./code-card-context";
import { useCopy } from "./use-copy";

/** Preserve Nextra's highlighted markup and controls, with the site's shared copy feedback. */
export function DocsCodeBlock({ "data-copy": copyEnabled, ...props }: ComponentProps<typeof Pre>) {
    const container = useRef<HTMLDivElement>(null);
    const { hasCopied, status, copy } = useCopy();
    const filename = props["data-filename"];
    const nested = useCodeCard();

    function copyCode() {
        const code = container.current?.querySelector("pre code");
        if (!code) return;
        // Nextra puts a space on every blank line so the line keeps its height.
        void copy((code.textContent ?? "").replace(/^ $/gm, ""), {
            eventName: "source_code_copied",
            properties: {
                context: "documentation",
                ...(typeof filename === "string" ? { filename } : {}),
            },
        });
    }

    const pre = <Pre {...props} data-copy={undefined} />;
    const copyControls = (className?: string) => copyEnabled === "" && <>
        <span className="sr-only" role="status">{status}</span>
        <CopyButton copied={hasCopied} onClick={copyCode} aria-label="Copy code" title="Copy code" className={className} />
    </>;

    if (nested) {
        return (
            <div ref={container} className="docs-code-block docs-code-block-nested flex min-w-0 gap-2">
                <div className="min-w-0 flex-1">{pre}</div>
                {copyControls("mt-1")}
            </div>
        );
    }

    return (
        <div ref={container} className="docs-code-block not-first:mt-5">
            <CodeCard className="docs-code-card">
                {filename ? (
                    <div className="relative min-w-0">
                        {pre}
                        {copyControls("absolute top-2 right-3")}
                    </div>
                ) : <>
                    <CodeCardHeader>
                        <CodeCardTitle>Code</CodeCardTitle>
                        {copyControls()}
                    </CodeCardHeader>
                    {pre}
                </>}
            </CodeCard>
        </div>
    );
}
