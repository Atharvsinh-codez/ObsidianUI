"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { reloadForMissingChunk } from "@/lib/missing-chunk";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    if (!reloadForMissingChunk(error)) console.error(error);
  }, [error]);

  return (
    <main id="main-content" className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">Something went wrong</h1>
      <p className="mt-3 max-w-sm text-pretty text-muted-foreground">This page hit a problem. Trying again usually fixes it.</p>
      <div className="mt-6 flex gap-2">
        <Button onClick={retry}>Try again</Button>
        <Button variant="outline" asChild><Link href="/">Go home</Link></Button>
      </div>
    </main>
  );
}
