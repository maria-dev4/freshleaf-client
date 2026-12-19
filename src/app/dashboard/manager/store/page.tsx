"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { LuPackageOpen, LuPencil, LuTrash2, LuX } from "react-icons/lu";
import api from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { money } from "@/lib/format";
import { Product } from "@/lib/types";
import { getErrorMessage } from "@/lib/utils";
import ProductForm from "@/components/ProductForm";

export default function ManagerStorePage() {
  const { data, loading, failed, reload } = useApi<{ products: Product[] }>(
    "/products/mine",
  );
  const [editing, setEditing] = useState<Product | null>(null);
  const [busyId, setBusyId] = useState("");

  const remove = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`))
      return;
    setBusyId(product._id);
    try {
      await api.delete(`/products/${product._id}`);
      toast.success("Product deleted successfully");
      await reload();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId("");
    }
  };

  const products = data?.products ?? [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My Store</h1>
          <p className="mt-1 text-ink/80">Manage the products of your store.</p>
        </div>
        <Link href="/dashboard/manager/add-product" className="btn-primary">
          Add Product
        </Link>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="skeleton h-72" />
        ) : failed ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load your products. Please try again in a moment.
          </p>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
            <LuPackageOpen size={52} className="text-leaf-light" />
            <p className="mt-4 text-xl font-semibold text-leaf">
              No products yet
            </p>
            <p className="mt-1 text-sm text-ink/75">
              Add your first product to start selling.
            </p>
            <Link
              href="/dashboard/manager/add-product"
              className="btn-primary mt-6"
            >
              Add Product
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-primary/40 bg-white">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-mint text-leaf">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                  <th className="px-4 py-3 font-semibold">Stock</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-primary/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {product.name}
                          </p>
                          <p className="text-xs text-ink/75">
                            {product.category} · {product.unit}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">
                        {money(product.finalPrice)}
                      </p>
                      {product.discountPrice > 0 && (
                        <p className="text-xs text-ink/60 line-through">
                          {money(product.price)}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.stock === 0
                            ? "bg-red-100 text-red-800"
                            : product.stock <= 10
                              ? "bg-orange-100 text-orange-900"
                              : "bg-primary text-ink"
                        }`}
                      >
                        {product.stock === 0
                          ? "Out of stock"
                          : `${product.stock} left`}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditing(product)}
                          className="btn-outline !px-3 !py-1.5 text-xs"
                        >
                          <LuPencil size={14} />
                          Edit
                        </button>
                        <button
                          onClick={() => remove(product)}
                          disabled={busyId === product._id}
                          className="inline-flex items-center gap-1 rounded-xl border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          <LuTrash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit product"
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/40 p-4"
        >
          <div className="my-8 w-full max-w-2xl rounded-3xl bg-cream p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Edit product</h2>
              <button
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-leaf hover:bg-mint"
              >
                <LuX size={18} />
              </button>
            </div>
            <ProductForm
              initial={editing}
              submitLabel="Save changes"
              onSaved={() => {
                setEditing(null);
                reload();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
