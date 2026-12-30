"use client";

import { useLayoutEffect } from "react";
import "./globals.css";
import ErrorPage from "@/components/pages/error-page";

export default function GlobalError(props: { error: unknown; retry: () => void }) {
  // This replaces the root layout and its theme provider, so the saved theme has to be applied again.
  useLayoutEffect(() => {
    let theme: string | null = null;
    try { theme = localStorage.getItem("theme"); } catch {}
    const dark = theme === "dark" || (theme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <title>Something went wrong | ObsidianUI</title>
        <ErrorPage {...props} />
      </body>
    </html>
  );
}
