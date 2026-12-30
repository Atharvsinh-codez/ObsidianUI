"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Search } from "lucide-react"
import { CommandPanel } from "./command-panel"
import { GlassLayers, glassFade } from "./liquid-glass"
import "./command-menu.css"

/** The sheet of glass the search sits on. It drops into place while its layers fade in. */
function CommandGlass({ children, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) {
    const still = useReducedMotion()

    return (
        <DialogPrimitive.Content forceMount asChild {...props}>
            <motion.div
                data-command-dialog=""
                className="command-glass liquid-glass"
                // A full transform string runs on the compositor, so the motion stays smooth while the rows render.
                variants={{
                    hidden: { transform: still ? "none" : "translateY(-14px) scale(0.95)", transition: { duration: still ? 0 : 0.14, ease: "easeIn" } },
                    shown: { transform: still ? "none" : "translateY(0px) scale(1)", transition: still ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.22 } },
                }}
                initial="hidden"
                animate="shown"
                exit="hidden"
            >
                <GlassLayers />
                <motion.div variants={glassFade}>{children}</motion.div>
            </motion.div>
        </DialogPrimitive.Content>
    )
}

export function CommandMenu({ open: controlledOpen, onOpenChange }: { open?: boolean; onOpenChange?: (open: boolean) => void } = {}) {
    const [localOpen, setLocalOpen] = React.useState(false)
    const returnFocusRef = React.useRef<HTMLElement | null>(null)
    const triggerRef = React.useRef<HTMLButtonElement>(null)
    const reduceMotion = useReducedMotion()
    const open = controlledOpen ?? localOpen
    const setOpen = React.useCallback((next: boolean) => {
        if (next && document.activeElement instanceof HTMLElement && !document.activeElement.closest("[data-command-dialog]")) {
            returnFocusRef.current = document.activeElement
        }
        if (controlledOpen === undefined) setLocalOpen(next)
        onOpenChange?.(next)
    }, [controlledOpen, onOpenChange])

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen(!open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [open, setOpen])

    const runCommand = React.useCallback((command: () => void) => {
        setOpen(false)
        command()
    }, [setOpen])

    return (
        <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
            <DialogPrimitive.Trigger asChild>
                <button
                    ref={triggerRef}
                    type="button"
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
                    aria-label="Open command menu"
                >
                    <Search className="size-4" />
                    <span className="hidden sm:inline">Search...</span>
                    <kbd className="hidden items-center gap-1 rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-xs sm:inline-flex">
                        <span>⌘</span>
                        <span>K</span>
                    </kbd>
                </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal forceMount>
                <AnimatePresence>
                    {open && (
                        <React.Fragment key="command-menu">
                            <DialogPrimitive.Overlay forceMount asChild>
                                <motion.div
                                    className="command-overlay"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.15 } }}
                                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </DialogPrimitive.Overlay>
                            <CommandGlass
                                onOpenAutoFocus={() => {
                                    if (document.activeElement instanceof HTMLElement && !document.activeElement.closest("[data-command-dialog]")) {
                                        returnFocusRef.current = document.activeElement
                                    }
                                }}
                                onCloseAutoFocus={event => {
                                    event.preventDefault()
                                    const target = returnFocusRef.current
                                    if (target?.isConnected) target.focus()
                                    else triggerRef.current?.focus()
                                }}
                            >
                                <DialogPrimitive.Title className="sr-only">Search ObsidianUI</DialogPrimitive.Title>
                                <DialogPrimitive.Description className="sr-only">Find components and pages, or change your theme.</DialogPrimitive.Description>
                                <CommandPanel onRun={runCommand} />
                            </CommandGlass>
                        </React.Fragment>
                    )}
                </AnimatePresence>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    )
}
