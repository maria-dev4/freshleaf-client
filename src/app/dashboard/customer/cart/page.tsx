"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuArrowRight,
  LuMinus,
  LuPlus,
  LuShoppingBasket,
  LuStore,
  LuTrash2,
} from "react-icons/lu";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    count,
    total,
    loading,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [busyId, setBusyId] = useState("");
  const [clearing, setClearing] = useState(false);

  const change = async (productId: string, quantity: number) => {
    setBusyId(productId);
    await updateQuantity(productId, quantity);
    setBusyId("");
  };

  const remove = async (productId: string) => {
    setBusyId(productId);
    await removeItem(productId);
    setBusyId("");
  };

  const removeAll = async () => {
    if (!window.confirm("Remove all items from your cart?")) return;
    setClearing(true);
    await clearCart();
    toast.success("All items removed from your cart");
    setClearing(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My Cart</h1>
          <p className="mt-1 text-ink/80">
            Review your groceries before checkout.
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={removeAll}
            disabled={clearing}
            className="inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
          >
            <LuTrash2 size={16} />
            {clearing ? "Removing..." : "Remove all"}
          </button>
        )}
      </div>

      {loading && items.length === 0 ? (
        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="space-y-4">
            {[0, 1, 2].map((item) => (
              <div key={item} className="skeleton h-32" />
            ))}
          </div>
          <div className="skeleton h-56" />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl bg-white p-10 text-center">
          <LuShoppingBasket size={52} className="text-leaf-light" />
          <p className="mt-4 text-xl font-semibold text-leaf">
            Your cart is empty
          </p>
          <p className="mt-1 max-w-sm text-sm text-ink/75">
            Looks like you have not added any groceries yet. Let us fill it with
            something fresh.
          </p>
          <Link href="/shop" className="btn-primary mt-6">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
          <ul className="space-y-4">
            {items.map(({ product, quantity }) => {
              const busy = busyId === product._id;
              const subtotal = product.finalPrice * quantity;
              const atLimit = quantity >= Math.min(product.stock, 20);
              return (
                <li
                  key={product._id}
                  className={`flex flex-col gap-4 rounded-3xl border border-primary/40 bg-white p-4 transition sm:flex-row sm:items-center ${
                    busy ? "opacity-60" : ""
                  }`}
                >
                  <Link
                    href={`/shop/${product._id}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-mint"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${product._id}`}
                      className="line-clamp-1 font-semibold text-ink hover:text-leaf"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/75">
                      <LuStore size={13} />
                      <span className="truncate">{product.storeName}</span>
                    </p>
                    <p className="mt-1 text-sm text-ink/80">
                      ৳{product.finalPrice} / {product.unit}
                      {product.discountPrice > 0 && (
                        <span className="ml-2 text-xs text-ink/60 line-through">
                          ৳{product.price}
                        </span>
                      )}
                    </p>
                    {atLimit && (
                      <p className="mt-1 text-xs font-medium text-orange-700">
                        Maximum available quantity
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center rounded-xl border border-primary/60">
                      <button
                        onClick={() => change(product._id, quantity - 1)}
                        disabled={busy || quantity <= 1}
                        aria-label="Decrease quantity"
                        className="flex h-10 w-10 items-center justify-center text-leaf transition hover:bg-mint disabled:opacity-40"
                      >
                        <LuMinus size={16} />
                      </button>
                      <span className="w-9 text-center font-semibold">
                        {quantity}
                      </span>
                      <button
                        onClick={() => change(product._id, quantity + 1)}
                        disabled={busy || atLimit}
                        aria-label="Increase quantity"
                        className="flex h-10 w-10 items-center justify-center text-leaf transition hover:bg-mint disabled:opacity-40"
                      >
                        <LuPlus size={16} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-leaf">৳{subtotal}</p>
                      <button
                        onClick={() => remove(product._id)}
                        disabled={busy}
                        className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-red-700 hover:underline disabled:opacity-50"
                      >
                        <LuTrash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="rounded-3xl border border-primary/40 bg-white p-6 xl:sticky xl:top-24">
            <h2 className="text-lg font-semibold">Cart summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/80">Total quantity</dt>
                <dd className="font-semibold">{count}</dd>
              </div>
              <div className="flex justify-between border-t border-primary/30 pt-3 text-base">
                <dt className="font-semibold">Total price</dt>
                <dd className="text-xl font-bold text-leaf">৳{total}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-ink/75">
              Delivery charge and any discount are shown at checkout.
            </p>
            <Link
              href="/dashboard/customer/checkout"
              className="btn-primary mt-5 w-full py-3"
            >
              Proceed to Checkout
              <LuArrowRight size={18} />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
