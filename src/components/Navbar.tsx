"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  LuClipboardList,
  LuHeart,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuSearch,
  LuShoppingCart,
  LuUserRound,
  LuX,
} from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { dashboardPath } from "@/lib/utils";

const iconButton =
  "relative flex h-10 w-10 items-center justify-center rounded-full bg-mint text-leaf transition hover:bg-leaf hover:text-white";

function Badge({ value }: { value: number }) {
  if (value <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-peach px-1 text-[11px] font-bold text-ink">
      {value > 99 ? "99+" : value}
    </span>
  );
}

const menuItemClass =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink hover:bg-mint";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const pathname = usePathname();
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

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

  const base = user ? dashboardPath(user.role) : "";
  const ordersLink =
    user?.role === "admin"
      ? { href: `${base}/transactions`, label: "Transactions" }
      : user?.role === "manager"
        ? { href: `${base}/orders`, label: "Manage Orders" }
        : { href: `${base}/orders`, label: "My Orders" };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const firstName = user ? user.name.split(" ")[0] : "";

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
                  : "text-ink/80 hover:bg-mint hover:text-leaf"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user && (
            <span className="hidden text-sm font-medium text-leaf xl:block">
              Happy Shopping, {firstName}!
            </span>
          )}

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
            <Badge value={wishCount} />
          </Link>

          <Link
            id="nav-cart"
            href="/dashboard/customer/cart"
            aria-label="Cart"
            className={iconButton}
          >
            <LuShoppingCart size={20} />
            <Badge value={cartCount} />
          </Link>

          {user && (
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfileOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-mint text-leaf"
                aria-label="Profile menu"
                aria-expanded={profileOpen}
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <LuUserRound size={20} />
                )}
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-leaf/10 bg-white p-2 shadow-lg">
                  <div className="border-b border-leaf/10 px-3 py-2">
                    <p className="truncate text-sm font-semibold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-ink/75">{user.email}</p>
                  </div>
                  <div className="mt-1">
                    <Link
                      href={`${base}/profile`}
                      onClick={() => setProfileOpen(false)}
                      className={menuItemClass}
                    >
                      <LuUserRound size={16} /> My Profile
                    </Link>
                    <Link
                      href={ordersLink.href}
                      onClick={() => setProfileOpen(false)}
                      className={menuItemClass}
                    >
                      <LuClipboardList size={16} /> {ordersLink.label}
                    </Link>
                    <Link
                      href={base}
                      onClick={() => setProfileOpen(false)}
                      className={menuItemClass}
                    >
                      <LuLayoutDashboard size={16} /> My Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                    >
                      <LuLogOut size={16} /> Logout
                    </button>
                  </div>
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
          {user && (
            <p className="px-4 pb-2 text-sm font-semibold text-leaf">
              Happy Shopping, {firstName}!
            </p>
          )}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium ${
                isActive(link.href) ? "bg-mint text-leaf" : "text-ink/80"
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
