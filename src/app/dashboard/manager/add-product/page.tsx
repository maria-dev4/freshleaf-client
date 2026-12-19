"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";

export default function AddProductPage() {
  const router = useRouter();

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Add Product</h1>
      <p className="mt-1 text-ink/80">Add a new grocery item to your store.</p>
      <div className="mt-6 rounded-3xl border border-primary/40 bg-white p-6">
        <ProductForm
          submitLabel="Add Product"
          onSaved={() => router.push("/dashboard/manager/store")}
        />
      </div>
    </div>
  );
}
