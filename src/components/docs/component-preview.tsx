"use client";

import { useId, useState, type ReactNode } from "react";
import { Code2, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { CopyButton } from "./animated-copy-icon";
import { CodeBlock } from "./code-block";
import { FullscreenIcon } from "./fullscreen-icon";
import { UnderlineTabsTrigger } from "./underline-tabs-trigger";
import { useCopy } from "./use-copy";
import { FULLSCREEN_SPRING, useFullscreenCard } from "./use-fullscreen-card";

interface ComponentPreviewProps {
    component: ReactNode;
    code: string;
    title?: string;
    className?: string;
    description?: string;
    previewClassName?: string;
    /** Adds a button that opens the preview full screen. */
    expandable?: boolean;
    /** Classes for the box around an expandable preview, such as its inline height. */
    frameClassName?: string;
}

export function ComponentPreview({
    component,
    code,
    title = "Component preview",
    className,
    description,
    previewClassName,
    expandable = false,
    frameClassName,
}: ComponentPreviewProps) {
    const [activeTab, setActiveTab] = useState("preview");
    const { hasCopied, status, copy } = useCopy();
    const [renderKey, setRenderKey] = useState(0);
    const reduce = useReducedMotion();
    const tabId = useId();
    const transition = { duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] as const };

    const { cardRef, slotRef, backdropRef, slotHeight, isOpen, isLifted, open, minimize, keepFocusInside } = useFullscreenCard();
    const fullscreenLabel = isOpen ? "Minimize preview" : "Open preview full screen";

    return (
        <div className={cn("group relative my-6 mb-10 min-w-0", className)}>
            <span className="sr-only" role="status">{status}</span>
            {description && (
                <p className="mb-4 max-w-2xl text-sm/relaxed text-muted-foreground">
                    {description}
                </p>
            )}
            {expandable && (
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            ref={backdropRef}
                            aria-hidden="true"
                            className="pointer-events-none fixed inset-0 z-44 bg-background/85"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                        />
                    )}
                </AnimatePresence>
            )}
            <div ref={slotRef} style={isLifted ? { height: slotHeight } : undefined}>
                <Tabs
                    ref={cardRef}
                    value={activeTab}
                    onValueChange={setActiveTab}
                    onKeyDown={expandable ? keepFocusInside : undefined}
                    data-fullscreen={isLifted ? "" : undefined}
                    className="gap-0 rounded-xl bg-muted p-1"
                >
                    <div className="flex min-h-10 shrink-0 flex-wrap items-center justify-between gap-x-2 px-2 pb-1">
                        <span className="flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-foreground">
                            <Code2 aria-hidden="true" className="size-3.5 shrink-0" />
                            <span className="truncate">{title}</span>
                        </span>
                        <div className="ml-auto flex items-center gap-1">
                            {activeTab === "preview" && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={() => setRenderKey((previous) => previous + 1)}
                                    className="size-8 rounded-full text-muted-foreground transition-colors hover:text-foreground"
                                    title="Reload component"
                                    aria-label="Reload component"
                                >
                                    <motion.span className="inline-flex" animate={{ rotate: reduce ? 0 : -180 * renderKey }} transition={transition}>
                                        <RotateCcw aria-hidden="true" className="size-3.5" />
                                    </motion.span>
                                </Button>
                            )}
                            {activeTab === "code" && (
                                <CopyButton
                                    copied={hasCopied}
                                    onClick={() => copy(code, {
                                        eventName: "source_code_copied",
                                        properties: { context: "component_preview", title },
                                    })}
                                    className="size-8 rounded-full text-muted-foreground transition-colors hover:text-foreground"
                                    aria-label="Copy example code"
                                />
                            )}
                            <TabsList aria-label="Component view" className="h-8 gap-0 rounded-none bg-transparent p-0">
                                {["preview", "code"].map((tab) => (
                                    <UnderlineTabsTrigger key={tab} value={tab} active={activeTab === tab} underlineId={`${tabId}-underline`} transition={transition} className="capitalize">
                                        {tab}
                                    </UnderlineTabsTrigger>
                                ))}
                            </TabsList>
                            {expandable && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={isOpen ? minimize : open}
                                    className="ml-1 size-8 rounded-full bg-foreground/6 text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground dark:bg-foreground/8 dark:hover:bg-foreground/14"
                                    title={fullscreenLabel}
                                    aria-label={fullscreenLabel}
                                >
                                    <FullscreenIcon open={isOpen} transition={reduce ? { duration: 0 } : FULLSCREEN_SPRING} />
                                </Button>
                            )}
                        </div>
                    </div>
                    <div className={cn("min-w-0 overflow-hidden rounded-lg border border-border bg-background", isLifted && "flex min-h-0 flex-1 flex-col")}>
                        <TabsContent value="preview" className={cn("min-w-0", isLifted && "min-h-0")}>
                            <div className={cn("relative mx-auto w-full overflow-hidden bg-background", isLifted && "h-full")}>
                                <motion.div
                                    key={renderKey}
                                    initial={reduce ? false : { opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={transition}
                                    className={cn("docs-preview-body flex min-h-[400px] w-full items-center justify-center p-4 sm:p-6", previewClassName, isLifted && "h-full min-h-0")}
                                >
                                    <div className={cn("flex w-full items-center justify-center", isLifted && "h-full")}>
                                        {expandable ? (
                                            <div className={cn("w-full", frameClassName, isLifted && "h-full")}>{component}</div>
                                        ) : component}
                                    </div>
                                </motion.div>
                            </div>
                        </TabsContent>
                        <TabsContent value="code" className={cn("h-[400px] min-w-0 overflow-auto", isLifted && "h-auto min-h-0")}>
                            <motion.div initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
                                <CodeBlock code={code} language="tsx" hideCopy nested className="p-4" />
                            </motion.div>
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
