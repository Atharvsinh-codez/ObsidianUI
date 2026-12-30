"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FileCode2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";

interface SourceFile { path: string; content: string }
interface SourceManifest { name: string; files: SourceFile[]; docs?: string }

const LANGUAGES: Record<string, string> = { css: "css", json: "json", svg: "markup" };

function languageFor(path: string) {
    return LANGUAGES[path.split(".").at(-1) ?? ""] ?? "tsx";
}

function isSourceFile(value: unknown): value is SourceFile {
    return typeof value === "object" && value !== null && "path" in value && typeof value.path === "string" &&
        "content" in value && typeof value.content === "string";
}

function isSourceManifest(value: unknown, componentName: string): value is SourceManifest {
    return typeof value === "object" && value !== null && "name" in value && value.name === componentName &&
        "files" in value && Array.isArray(value.files) && value.files.length > 0 && value.files.every(isSourceFile);
}

function SourceFileSelect({ files, value, onChange }: { files: SourceFile[]; value: string; onChange: (path: string) => void }) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const selectId = useId();

    useEffect(() => {
        const trigger = triggerRef.current;
        if (!trigger) return;
        const handleChange = (event: Event) => {
            const path = (event.target as HTMLButtonElement).value;
            if (path) onChange(path);
        };
        trigger.addEventListener("change", handleChange);
        return () => trigger.removeEventListener("change", handleChange);
    }, [onChange]);

    return (
        <div className="space-y-1.5">
            <label htmlFor={selectId} className="block text-xs font-medium text-muted-foreground">Source file</label>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger ref={triggerRef} id={selectId} className="h-11 w-full min-w-0 rounded-xl border-input/80 bg-background px-3 font-mono text-xs text-foreground shadow-xs transition-colors hover:bg-muted/30 focus-visible:border-ring focus-visible:ring-ring/50 sm:text-sm">
                    <SelectValue placeholder="Select source file" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border border-border bg-popover font-mono text-xs text-popover-foreground shadow-xl sm:text-sm">
                    {files.map(file => (
                        <SelectItem key={file.path} value={file.path} className="my-0.5 cursor-pointer rounded-lg px-2.5 py-2 focus:bg-accent focus:text-accent-foreground">
                            <span className="flex items-center gap-2">
                                <FileCode2 aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                                <span>{file.path}</span>
                            </span>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}

/** Load the generated manifest from this same build only when its source is requested. */
export function RegistrySource({ componentName }: { componentName: string }) {
    const [manifest, setManifest] = useState<SourceManifest | null>(null);
    const [selectedPath, setSelectedPath] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const controller = useRef<AbortController | null>(null);
    const reduce = useReducedMotion();
    useEffect(() => () => controller.current?.abort(), []);

    async function loadSource() {
        controller.current?.abort();
        const request = new AbortController();
        controller.current = request;
        setLoading(true);
        setError("");
        try {
            if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(componentName)) throw new Error("Invalid component name");
            const response = await fetch(`/r/${componentName}.json`, { signal: request.signal, cache: "no-store" });
            if (!response.ok) throw new Error("Source unavailable");
            const loaded: unknown = await response.json();
            if (!isSourceManifest(loaded, componentName)) throw new Error("Invalid source manifest");
            if (request.signal.aborted) return;
            setManifest(loaded);
            setSelectedPath((loaded.files.find(file => file.path.endsWith(`/${componentName}.tsx`)) ?? loaded.files[0]).path);
        } catch {
            if (!request.signal.aborted) setError("Source files could not be loaded. Try again or use the installation command above.");
        } finally {
            if (!request.signal.aborted) setLoading(false);
        }
    }

    const selectedFile = manifest?.files.find(file => file.path === selectedPath);
    return (
        <div className="space-y-3">
            {!manifest && (
                <Button type="button" variant="outline" onClick={loadSource} disabled={loading}>
                    {loading ? "Loading source…" : error ? "Retry loading source" : "View source files"}
                </Button>
            )}
            <p role="status" className={cn("text-sm text-muted-foreground", !error && !loading && "sr-only")}>{error || (loading ? "Loading source files" : "")}</p>
            {manifest && selectedFile && <>
                <p className="text-sm text-muted-foreground">Copy each required file to the displayed path in your project. You can skip files you already have.</p>
                <SourceFileSelect files={manifest.files} value={selectedPath} onChange={setSelectedPath} />
                <motion.div key={selectedFile.path} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}>
                    <CodeBlock code={selectedFile.content} language={languageFor(selectedFile.path)} title={selectedFile.path} className="max-h-112" />
                </motion.div>
                {typeof manifest.docs === "string" && manifest.docs && <p className="text-sm whitespace-pre-line text-muted-foreground">{manifest.docs}</p>}
            </>}
        </div>
    );
}
