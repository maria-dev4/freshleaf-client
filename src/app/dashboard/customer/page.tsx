"use client";

import Link from "next/link";
import {
  LuClipboardList,
  LuHeart,
  LuShoppingBag,
  LuShoppingCart,
} from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function CustomerOverview() {
  const { user } = useAuth();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();

  const cards = [
    {
      href: "/dashboard/customer/cart",
      label: "My Cart",
      value: `${cartCount} items`,
      icon: LuShoppingCart,
    },
    {
      href: "/dashboard/customer/wishlist",
      label: "Wishlist",
      value: `${wishCount} saved`,
      icon: LuHeart,
    },
    {
      href: "/dashboard/customer/orders",
      label: "My Orders",
      value: "View orders",
      icon: LuClipboardList,
    },
    {
      href: "/shop",
      label: "Shop",
      value: "Browse groceries",
      icon: LuShoppingBag,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Welcome, {user?.name.split(" ")[0]}!
      </h1>
      <p className="mt-1 text-ink/80">
        Here is a quick look at your FreshLeaf account.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="glow-card flex items-center gap-4 rounded-3xl bg-white p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
                <Icon size={22} />
              </span>
              <div>
                <p className="text-sm text-ink/75">{card.label}</p>
                <p className="font-semibold text-leaf">{card.value}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
