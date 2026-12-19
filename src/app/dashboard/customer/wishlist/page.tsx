"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LuHeartOff } from "react-icons/lu";
import api from "@/lib/api";
import { Product } from "@/lib/types";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid, { ProductSkeletons } from "@/components/ProductGrid";

const cols = "sm:grid-cols-2 xl:grid-cols-3";

export default function WishlistPage() {
  const { has } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api
      .get("/wishlist")
      .then((res) => setProducts(res.data.products))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const visible = products.filter((product) => has(product._id));

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">My Wishlist</h1>
      <p className="mt-1 text-ink/80">Groceries you saved for later.</p>

      <div className="mt-6">
        {loading ? (
          <ProductSkeletons count={3} cols={cols} />
        ) : failed ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load your wishlist. Please try again in a moment.
          </p>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
            <LuHeartOff size={52} className="text-leaf-light" />
            <p className="mt-4 text-xl font-semibold text-leaf">
              Your wishlist is empty
            </p>
            <p className="mt-1 max-w-sm text-sm text-ink/75">
              Tap the heart on any product to save it here and come back to it
              later.
            </p>
            <Link href="/shop" className="btn-primary mt-6">
              Explore products
            </Link>
          </div>
        ) : (
          <ProductGrid products={visible} cols={cols} />
        )}
      </div>
    </div>
  );
}
