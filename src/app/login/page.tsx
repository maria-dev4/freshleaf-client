"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";

const fieldClass =
  "mt-2 w-full rounded-xl border border-cream-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm transition outline-none placeholder:text-ink-500/60 focus:border-leaf-400 focus:ring-2 focus:ring-leaf-200";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login(form);
      router.replace("/");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to sign in right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-16 sm:px-6">
      <div className="grid w-full gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="mx-auto w-full max-w-md">
          <p className="text-sm font-semibold tracking-[0.2em] text-leaf-600 uppercase">
            Welcome back
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Sign in to FreshLeaf
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink-500">
            Track orders, save favourites and reorder your weekly basket in one
            tap.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-ink-700"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-ink-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                placeholder="Your password"
                className={fieldClass}
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-leaf-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-leaf-900/20 transition hover:bg-leaf-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink-500">
            New to FreshLeaf?{" "}
            <Link
              href="/register"
              className="font-semibold text-leaf-700 hover:text-leaf-800"
            >
              Create an account
            </Link>
          </p>
        </div>

        <aside className="hidden rounded-3xl bg-leaf-950 p-10 text-leaf-50 lg:block">
          <p className="text-xs font-medium tracking-[0.2em] text-leaf-300 uppercase">
            FreshLeaf account
          </p>
          <h2 className="mt-4 text-2xl leading-snug font-semibold">
            Good food, without the queue.
          </h2>
          <ul className="mt-8 space-y-4 text-sm text-leaf-100/80">
            <li className="flex gap-3">
              <span aria-hidden className="text-leaf-400">
                ●
              </span>
              Save your weekly basket and reorder in seconds.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-leaf-400">
                ●
              </span>
              Follow your delivery from the farm to your door.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="text-leaf-400">
                ●
              </span>
              Store managers can manage their shop from the same account.
            </li>
          </ul>
          <p className="mt-10 border-t border-leaf-800 pt-6 text-xs text-leaf-400">
            Your session is kept in a secure, HTTP-only cookie.
          </p>
        </aside>
      </div>
    </section>
  );
}
