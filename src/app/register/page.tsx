"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ApiError, type Role } from "@/lib/api";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 w-full rounded-xl border border-cream-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm transition outline-none placeholder:text-ink-500/60 focus:border-leaf-400 focus:ring-2 focus:ring-leaf-200";

const roleOptions: Array<{ value: Role; label: string; hint: string }> = [
  {
    value: "customer",
    label: "Customer",
    hint: "Shop fresh produce for home delivery.",
  },
  {
    value: "manager",
    label: "Store manager",
    hint: "Run your own storefront on FreshLeaf.",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
    confirmPassword: "",
    role: "customer" as Role,
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        photoURL: form.photoURL,
        role: form.role,
      });
      router.replace("/");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to create your account right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <div className="mx-auto w-full max-w-xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-leaf-600 uppercase">
            Join FreshLeaf
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Create your account
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink-500">
            One account for shopping and for managing a storefront. It takes
            less than a minute.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-ink-700"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Ava Green"
                  className={fieldClass}
                />
              </div>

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
            </div>

            <div>
              <label
                htmlFor="photoURL"
                className="text-sm font-medium text-ink-700"
              >
                Photo URL{" "}
                <span className="font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="photoURL"
                name="photoURL"
                type="url"
                autoComplete="url"
                value={form.photoURL}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    photoURL: event.target.value,
                  }))
                }
                placeholder="https://example.com/avatar.jpg"
                className={fieldClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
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
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      password: event.target.value,
                    }))
                  }
                  placeholder="At least 6 characters"
                  className={fieldClass}
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-ink-700"
                >
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={form.confirmPassword}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      confirmPassword: event.target.value,
                    }))
                  }
                  placeholder="Repeat your password"
                  className={fieldClass}
                />
              </div>
            </div>
            <p className="-mt-2 text-xs leading-5 text-ink-500">
              Use at least 6 characters with one uppercase and one lowercase
              letter.
            </p>

            <fieldset>
              <legend className="text-sm font-medium text-ink-700">
                I’m signing up as
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {roleOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex cursor-pointer flex-col gap-1 rounded-xl border px-4 py-3 text-sm transition",
                      form.role === option.value
                        ? "border-leaf-500 bg-leaf-50 ring-2 ring-leaf-200"
                        : "border-cream-200 bg-white hover:border-leaf-300",
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium text-ink-900">
                      <input
                        type="radio"
                        name="role"
                        value={option.value}
                        checked={form.role === option.value}
                        onChange={() =>
                          setForm((current) => ({
                            ...current,
                            role: option.value,
                          }))
                        }
                        className="accent-leaf-600"
                      />
                      {option.label}
                    </span>
                    <span className="pl-6 text-xs text-ink-500">
                      {option.hint}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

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
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-leaf-700 hover:text-leaf-800"
            >
              Sign in
            </Link>
          </p>
        </div>

        <aside className="hidden rounded-3xl bg-leaf-50 p-8 sm:p-10 lg:block">
          <p className="text-xs font-medium tracking-[0.2em] text-leaf-700 uppercase">
            Membership perks
          </p>
          <h2 className="mt-4 text-2xl leading-snug font-semibold text-leaf-950">
            A shorter trip from the field to your fork.
          </h2>
          <ul className="mt-8 space-y-4 text-sm leading-6 text-ink-700">
            <li className="flex gap-3">
              <span aria-hidden className="mt-0.5 text-leaf-600">
                ✓
              </span>
              Free delivery on orders over $35.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-0.5 text-leaf-600">
                ✓
              </span>
              Early access to seasonal boxes and farm drops.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-0.5 text-leaf-600">
                ✓
              </span>
              Reusable crates collected on your next delivery.
            </li>
          </ul>
          <p className="mt-10 border-t border-leaf-200 pt-6 text-xs leading-5 text-ink-500">
            Store managers get a dedicated storefront with their name as the
            default shop title.
          </p>
        </aside>
      </div>
    </section>
  );
}
