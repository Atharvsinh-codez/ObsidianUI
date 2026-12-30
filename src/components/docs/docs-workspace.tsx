"use client";

import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { r2 } from "@/lib/r2";
import { cn } from "@/lib/utils";
import { docsPages, DocsNavigation } from "./docs-navigation";
import { TocRail } from "./toc-rail";
import { useTocRail } from "./use-toc-rail";

function DocsBrand() {
  return (
    <Link className="docs-brand" href="/" aria-label="ObsidianUI home">
      <Image src={r2("/logo/bg-less.png")} alt="" width={26} height={26} />
      <span>ObsidianUI</span>
    </Link>
  );
}

function NavigationPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="docs-sidebar-scroll"><DocsNavigation onNavigate={onNavigate} /></div>
      <div className="docs-sidebar-fade" aria-hidden="true" />
    </>
  );
}

function MobileDocsMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild><Button variant="ghost" size="sm" className="docs-mobile-trigger" aria-label="Open documentation menu">Menu</Button></SheetTrigger>
      <SheetContent side="left" className="docs-mobile-sheet obsidian-docs">
        <SheetHeader><SheetTitle><DocsBrand /></SheetTitle><SheetDescription className="sr-only">Browse the ObsidianUI documentation.</SheetDescription></SheetHeader>
        <NavigationPanel onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

/** Inset reading workspace adapted from EvilCharts. See THIRD_PARTY_NOTICES.md. */
export function DocsWorkspace({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const tocRail = useTocRail(workspaceRef, pathname, children);
  const currentPage = docsPages.find(page => page.href === pathname);

  return (
    <div ref={workspaceRef} className="docs-workspace" data-sidebar-collapsed={collapsed}>
      <aside className="docs-sidebar" aria-label="Documentation sidebar">
        <div className="docs-sidebar-header">
          <span className="docs-sidebar-title" aria-hidden={collapsed}>Documentation</span>
          <Button variant="ghost" size="icon-sm" className="docs-sidebar-toggle" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand documentation sidebar" : "Collapse documentation sidebar"} aria-expanded={!collapsed} aria-controls="docs-desktop-navigation">
            <span className="docs-sidebar-toggle-icons" aria-hidden="true">
              <PanelLeftClose className={cn("docs-sidebar-toggle-icon", !collapsed && "is-visible")} />
              <PanelLeftOpen className={cn("docs-sidebar-toggle-icon", collapsed && "is-visible")} />
            </span>
          </Button>
        </div>
        <div id="docs-desktop-navigation" className="docs-sidebar-content" aria-hidden={collapsed} inert={collapsed}>
          <NavigationPanel />
        </div>
      </aside>

      <div className="docs-surface">
        <header className="docs-toolbar">
          <div className="docs-toolbar-leading">
            <MobileDocsMenu key={pathname} />
            <div className="docs-breadcrumb" aria-label="Breadcrumb"><span>Docs</span><span className="docs-breadcrumb-separator" aria-hidden="true">/</span><span>{currentPage?.title ?? "Documentation"}</span></div>
          </div>
        </header>
        <div className="docs-document">{children}</div>
      </div>
      {tocRail?.container.isConnected && createPortal(<TocRail {...tocRail} />, tocRail.container)}
    </div>
  );
}
