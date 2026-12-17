"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import {
  LuHeart,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuSearch,
  LuShoppingCart,
  LuX,
} from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";
import { dashboardPath } from "@/lib/utils";

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full bg-mint text-leaf transition hover:bg-leaf hover:text-white";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const links = user
    ? [
        { href: "/", label: "Home" },
        { href: "/shop", label: "Shop" },
        { href: dashboardPath(user.role), label: "Dashboard" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/shop", label: "Shop" },
        { href: "/login", label: "Login" },
        { href: "/register", label: "Register" },
      ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    await logout();
    setProfileOpen(false);
    setMenuOpen(false);
    toast.success("Logged out successfully");
    router.push("/");
  };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    router.push(`/shop?search=${encodeURIComponent(text)}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-leaf/10 bg-cream/90 backdrop-blur">
      <div className="page-container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/icon.svg" alt="FreshLeaf" className="h-10 w-10" />
          <span className="font-heading text-2xl font-bold">
            <span className="text-leaf">Fresh</span>
            <span className="text-leaf-light">Leaf</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-mint text-leaf"
                  : "text-ink/70 hover:bg-mint hover:text-leaf"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setSearchOpen((open) => !open)}
            aria-label="Search"
            className={iconButton}
          >
            {searchOpen ? <LuX size={20} /> : <LuSearch size={20} />}
          </button>

          <Link
            href="/dashboard/customer/wishlist"
            aria-label="Wishlist"
            className={iconButton}
          >
            <LuHeart size={20} />
          </Link>

          <Link
            href="/dashboard/customer/cart"
            aria-label="Cart"
            className={iconButton}
          >
            <LuShoppingCart size={20} />
          </Link>

          {user && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-mint font-semibold text-leaf"
                aria-label="Profile menu"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-leaf/10 bg-white p-2 shadow-lg">
                  <div className="border-b border-leaf/10 px-3 py-2">
                    <p className="truncate text-sm font-semibold">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-ink/60">{user.email}</p>
                  </div>
                  <Link
                    href={dashboardPath(user.role)}
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-mint"
                  >
                    <LuLayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LuLogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-leaf md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-leaf/10 bg-cream">
          <form
            onSubmit={handleSearch}
            className="page-container flex gap-3 py-3"
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vegetables, fruits, rice, milk..."
              className="input-field"
            />
            <button type="submit" className="btn-primary shrink-0">
              Search
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <nav className="border-t border-leaf/10 bg-cream px-5 py-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium ${
                isActive(link.href) ? "bg-mint text-leaf" : "text-ink/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
