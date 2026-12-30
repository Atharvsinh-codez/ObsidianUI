"use client";

import { Component, type ReactNode } from "react";

/** Keeps a live preview that fails to load or crashes inside its own card instead of taking the page down. */
export class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex size-full min-h-24 items-center justify-center p-4 text-center text-sm text-balance text-muted-foreground">
        This preview didn&apos;t load. Refresh the page to try again.
      </div>
    );
  }
}
