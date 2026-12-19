"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="page-container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <img src="/icon.svg" alt="" className="h-20 w-20 opacity-90" />
      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-ink/80">
        An unexpected problem happened. You can try again, or go back to the
        homepage or your dashboard.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button onClick={reset} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-outline">
          Back to home
        </Link>
        <Link href="/dashboard" className="btn-outline">
          Go to dashboard
        </Link>
      </div>
    </section>
  );
}
