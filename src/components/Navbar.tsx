"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { cn, getInitials } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Shop" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isActive = (href: string) => href === "/" && pathname === "/";

  async function handleLogout() {
    setLoggingOut(true);
    await logout();
    setLoggingOut(false);
    setOpen(false);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-cream-200 bg-cream-50/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf-600 text-base text-white shadow-sm shadow-leaf-900/20"
          >
            🌿
          </span>
          <span className="text-lg font-semibold tracking-tight">
            FreshLeaf
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-leaf-100 text-leaf-800"
                    : "text-ink-700 hover:bg-leaf-50 hover:text-leaf-700",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <div
              aria-hidden
              className="h-9 w-28 animate-pulse rounded-full bg-cream-200"
            />
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5">
                {user.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-leaf-100"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-100 text-sm font-semibold text-leaf-800">
                    {getInitials(user.name)}
                  </span>
                )}
                <div className="leading-tight">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs capitalize text-ink-500">
                    {user.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-full border border-cream-200 px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:border-leaf-300 hover:text-leaf-700 disabled:opacity-60"
              >
                {loggingOut ? "Signing out…" : "Sign out"}
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:text-leaf-700"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-leaf-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-leaf-900/20 transition hover:bg-leaf-700"
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream-200 text-ink-700 transition hover:border-leaf-300 md:hidden"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-cream-200 bg-cream-50 px-4 pt-3 pb-6 md:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-3 py-2.5 text-sm font-medium",
                    isActive(link.href)
                      ? "bg-leaf-100 text-leaf-800"
                      : "text-ink-700 hover:bg-leaf-50",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-cream-200 pt-4">
            {loading ? null : user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.photoURL}
                      alt=""
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-leaf-100"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-100 text-sm font-semibold text-leaf-800">
                      {getInitials(user.name)}
                    </span>
                  )}
                  <div className="leading-tight">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs capitalize text-ink-500">
                      {user.role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="w-full rounded-full border border-cream-200 px-3.5 py-2.5 text-sm font-medium text-ink-700 transition hover:border-leaf-300 hover:text-leaf-700 disabled:opacity-60"
                >
                  {loggingOut ? "Signing out…" : "Sign out"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-cream-200 px-3 py-2.5 text-center text-sm font-medium text-ink-700"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-leaf-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Create account
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
