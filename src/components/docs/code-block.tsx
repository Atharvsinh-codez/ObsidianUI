"use client";

import { useContext } from "react";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import { cn } from "@/lib/utils";
import { CopyButton } from "./animated-copy-icon";
import { CodeCard, CodeCardBody, CodeCardHeader, CodeCardTitle } from "./code-card";
import { CodeCardCopyContext, useCodeCard } from "./code-card-context";
import { useCopy } from "./use-copy";

const codeTheme: PrismTheme = {
    plain: { color: "var(--foreground)", backgroundColor: "transparent" },
    styles: [
        { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "var(--muted-foreground)" } },
        { types: ["punctuation", "operator"], style: { color: "var(--muted-foreground)" } },
        { types: ["keyword", "atrule", "boolean"], style: { color: "var(--foreground)", fontWeight: "500" } },
        { types: ["string", "attr-value"], style: { color: "var(--muted-foreground)" } },
    ],
};

function HighlightedCode({ code, language, lineNumbers }: { code: string; language: string; lineNumbers: boolean }) {
    return (
        <Highlight theme={codeTheme} code={code} language={language}>
            {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre className="font-mono text-[13px] leading-relaxed" style={{ ...style, backgroundColor: "transparent", margin: 0, padding: 0 }}>
                    {tokens.map((line, index) => (
                        <div key={index} {...getLineProps({ line })} className="table-row">
                            {lineNumbers && <span aria-hidden="true" className="table-cell w-8 pr-4 text-right text-xs text-muted-foreground/60 tabular-nums select-none">{index + 1}</span>}
                            <span className="table-cell">{line.map((token, key) => <span key={key} {...getTokenProps({ token })} />)}</span>
                        </div>
                    ))}
                </pre>
            )}
        </Highlight>
    );
}

interface CodeBlockProps {
    code: string;
    language?: string;
    className?: string;
    title?: string;
    hideCopy?: boolean;
    nested?: boolean;
}

export function CodeBlock({ code, language = "bash", className, title = "Code", hideCopy, nested }: CodeBlockProps) {
    const cardHasCopy = useContext(CodeCardCopyContext);
    const insideCard = useCodeCard();
    const { hasCopied, status, copy } = useCopy();

    const copyControls = !(hideCopy ?? cardHasCopy) && <>
        <span className="sr-only" role="status">{status}</span>
        <CopyButton
            copied={hasCopied}
            onClick={() => copy(code, {
                eventName: "source_code_copied",
                properties: { context: "code_block", language, title },
            })}
            aria-label="Copy code"
        />
    </>;

    if (nested ?? insideCard) {
        return (
            <div className={cn("flex min-w-0 gap-2 not-first:mt-3", className)}>
                <div className="min-w-0 flex-1 overflow-auto">
                    <HighlightedCode code={code} language={language} lineNumbers={false} />
                </div>
                {copyControls}
            </div>
        );
    }

    return (
        <CodeCard className={cn("mb-4", className)}>
            <CodeCardHeader>
                <CodeCardTitle>{title}</CodeCardTitle>
                {copyControls}
            </CodeCardHeader>
            <CodeCardBody className="overflow-x-auto">
                <HighlightedCode code={code} language={language} lineNumbers />
            </CodeCardBody>
        </CodeCard>
    );
}
