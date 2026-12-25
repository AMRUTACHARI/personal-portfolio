"use client";

import React from "react";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-32 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
        Something went wrong
      </span>
      <h1 className="mt-3 font-editorial text-4xl font-semibold text-[var(--text-primary)]">
        Unexpected Runtime Error
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        {error.message || "An unexpected error occurred while rendering this page."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--bg-button)] px-6 py-3 text-sm font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
      >
        <RefreshCw className="h-4 w-4" />
        <span>Try Again</span>
      </button>
    </section>
  );
}
