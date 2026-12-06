"use client";

import Link from "next/link";
import { AlertTriangle, LayoutDashboard, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-danger/10 text-danger">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </span>
      <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
        That screen could not load.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {error.message || "Something went wrong while loading admin data."}
        {error.digest ? (
          <span className="mt-2 block text-xs text-ink-muted/80">
            Reference: {error.digest}
          </span>
        ) : null}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Button type="button" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
        <Button variant="outline" render={<Link href="/admin" />}>
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          Dashboard
        </Button>
      </div>
    </div>
  );
}
