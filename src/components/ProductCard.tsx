"use client";

import { PointerEvent, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { LuHeart, LuShoppingCart, LuStore } from "react-icons/lu";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const imageRef = useRef<HTMLImageElement>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 180, damping: 18 });

  const wished = has(product._id);
  const hasOffer = product.discountPrice > 0;
  const percent = hasOffer
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;
  const outOfStock = product.stock <= 0;
  const lowStock = !outOfStock && product.stock <= 10;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 10);
    tiltX.set(-py * 10);
  };

  const reset = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="glow-card shine group flex h-full flex-col rounded-3xl bg-white p-3"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mint">
        <img
          ref={imageRef}
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {hasOffer && (
          <span className="absolute left-2 top-2 rounded-full bg-peach px-2.5 py-1 text-xs font-bold text-leaf">
            -{percent}%
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 text-sm font-semibold text-leaf backdrop-blur-[2px]">
            Out of stock
          </div>
        )}

        <button
          onClick={() => toggle(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow transition hover:scale-110"
        >
          {wished && (
            <motion.span
              key="ring"
              initial={{ scale: 0.6, opacity: 0.8 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 rounded-full border-2 border-peach"
            />
          )}
          <motion.span
            key={wished ? "on" : "off"}
            initial={{ scale: 0.5 }}
            animate={{ scale: [0.5, 1.35, 1] }}
            transition={{ duration: 0.4 }}
            className={wished ? "text-red-500" : "text-leaf"}
          >
            <LuHeart
              size={18}
              style={{ fill: wished ? "currentColor" : "none" }}
            />
          </motion.span>
        </button>
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <span className="w-fit rounded-full bg-mint px-2.5 py-0.5 text-xs font-medium text-leaf">
          {product.category}
        </span>
        <h3 className="mt-2 line-clamp-1 text-base font-semibold">
          {product.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/75">
          <LuStore size={13} />
          <span className="truncate">{product.storeName}</span>
        </p>

        <div className="mt-2 flex items-end justify-between">
          <p className="text-lg font-bold text-leaf">
            ৳{product.finalPrice}
            {hasOffer && (
              <span className="ml-1.5 text-sm font-normal text-ink/40 line-through">
                ৳{product.price}
              </span>
            )}
            <span className="ml-1 text-xs font-normal text-ink/75">
              / {product.unit}
            </span>
          </p>
        </div>

        <p
          className={`mt-1 text-xs font-medium ${
            outOfStock
              ? "text-red-600"
              : lowStock
                ? "text-orange-600"
                : "text-leaf-light"
          }`}
        >
          {outOfStock
            ? "Out of stock"
            : lowStock
              ? `Only ${product.stock} left`
              : "In stock"}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link
            href={`/shop/${product._id}`}
            className="btn-outline text-xs sm:text-sm"
          >
            View Details
          </Link>
          <button
            onClick={() => addToCart(product, imageRef.current)}
            disabled={outOfStock}
            className="btn-primary !px-3 !py-2 text-xs sm:text-sm"
          >
            <LuShoppingCart size={15} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
