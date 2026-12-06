"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-danger/10 text-danger">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
        Something went wrong.
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        The page could not load. Try again, or head back to the homepage.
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
        <Button variant="outline" render={<Link href="/" />}>
          <Home className="h-4 w-4" aria-hidden="true" />
          Go home
        </Button>
      </div>
    </div>
  );
}
