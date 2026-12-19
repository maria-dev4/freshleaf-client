"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
  LuArrowLeft,
  LuHeart,
  LuMinus,
  LuPackageX,
  LuPlus,
  LuShoppingCart,
  LuStore,
} from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/lib/types";
import Magnetic from "@/components/Magnetic";

function DetailsSkeleton() {
  return (
    <div className="page-container grid gap-10 py-10 md:grid-cols-2">
      <div className="skeleton aspect-square" />
      <div className="space-y-4">
        <div className="skeleton h-6 w-32" />
        <div className="skeleton h-10 w-3/4" />
        <div className="skeleton h-24" />
        <div className="skeleton h-12 w-1/2" />
        <div className="skeleton h-14" />
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const imageRef = useRef<HTMLImageElement>(null);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const loggedIn = Boolean(user);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [authLoading, user, pathname, router]);

  useEffect(() => {
    if (!loggedIn) return;
    let ignore = false;
    setLoading(true);
    setNotFound(false);
    api
      .get(`/products/${id}`)
      .then((res) => {
        if (!ignore) {
          setProduct(res.data.product);
          setQuantity(1);
        }
      })
      .catch(() => {
        if (!ignore) setNotFound(true);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id, loggedIn]);

  if (authLoading || !user || loading) {
    return <DetailsSkeleton />;
  }

  if (notFound || !product) {
    return (
      <section className="page-container flex min-h-[60vh] flex-col items-center justify-center text-center">
        <LuPackageX size={52} className="text-leaf-light" />
        <h1 className="mt-4 text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-ink/80">
          This product may have been removed or the link is incorrect.
        </p>
        <Link href="/shop" className="btn-primary mt-6">
          Back to shop
        </Link>
      </section>
    );
  }

  const hasOffer = product.discountPrice > 0;
  const percent = hasOffer
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;
  const saved = hasOffer ? product.price - product.discountPrice : 0;
  const outOfStock = product.stock <= 0;
  const maxQuantity = Math.min(product.stock, 20);
  const wished = has(product._id);

  return (
    <section className="page-container py-8 sm:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm font-medium text-leaf hover:underline"
      >
        <LuArrowLeft size={16} />
        Back to shop
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-primary/40 bg-mint">
          <img
            ref={imageRef}
            src={product.image}
            alt=" "
            className="h-full w-full object-cover"
          />
          {hasOffer && (
            <span className="absolute left-4 top-4 rounded-full bg-peach px-3.5 py-1.5 text-sm font-bold text-ink">
              -{percent}% OFF
            </span>
          )}
          {outOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 text-lg font-semibold text-leaf backdrop-blur-[2px]">
              Out of stock
            </div>
          )}
        </div>

        <div>
          <span className="rounded-full bg-mint px-3 py-1 text-sm font-medium text-leaf">
            {product.category}
          </span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-end gap-3">
            <p className="text-3xl font-bold text-leaf">
              ৳{product.finalPrice}
            </p>
            {hasOffer && (
              <p className="pb-1 text-lg text-ink/60 line-through">
                ৳{product.price}
              </p>
            )}
            <p className="pb-1 text-sm text-ink/80">/ {product.unit}</p>
          </div>
          {hasOffer && (
            <p className="mt-1 text-sm font-medium text-orange-700">
              You save ৳{saved} ({percent}% off)
            </p>
          )}

          <p
            className={`mt-3 text-sm font-semibold ${
              outOfStock
                ? "text-red-700"
                : product.stock <= 10
                  ? "text-orange-700"
                  : "text-leaf-light"
            }`}
          >
            {outOfStock
              ? "Currently out of stock"
              : product.stock <= 10
                ? `Only ${product.stock} left in stock`
                : `In stock (${product.stock} available)`}
          </p>

          <p className="mt-5 leading-relaxed text-ink/85">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-4 rounded-2xl border border-primary/40 bg-white p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
              <LuStore size={22} />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-ink/75">Sold by</p>
              <p className="truncate font-semibold">{product.storeName}</p>
            </div>
            <Link
              href={`/shop?store=${product.store}`}
              className="ml-auto shrink-0 text-sm font-semibold text-leaf hover:underline"
            >
              More from this store
            </Link>
          </div>

          {!outOfStock && (
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center rounded-xl border border-primary/60 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center text-leaf transition hover:bg-mint disabled:opacity-40"
                >
                  <LuMinus size={16} />
                </button>
                <span className="w-10 text-center font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(maxQuantity, q + 1))
                  }
                  disabled={quantity >= maxQuantity}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center text-leaf transition hover:bg-mint disabled:opacity-40"
                >
                  <LuPlus size={16} />
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Magnetic className="inline-block flex-1 sm:flex-none">
              <button
                onClick={() => addToCart(product, imageRef.current, quantity)}
                disabled={outOfStock}
                className="btn-primary w-full px-8 py-3.5 text-base"
              >
                <LuShoppingCart size={18} />
                Add to Cart
              </button>
            </Magnetic>
            <button
              onClick={() => toggle(product)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              className="btn-outline px-5 py-3.5"
            >
              <LuHeart
                size={18}
                className={wished ? "text-red-500" : ""}
                style={{ fill: wished ? "currentColor" : "none" }}
              />
              {wished ? "Saved" : "Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
