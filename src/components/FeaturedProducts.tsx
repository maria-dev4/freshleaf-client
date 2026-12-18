"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LuPackageOpen } from "react-icons/lu";
import api from "@/lib/api";
import { Product } from "@/lib/types";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import ProductGrid, { ProductSkeletons } from "./ProductGrid";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api
      .get("/products/featured")
      .then((res) => setProducts(res.data.products))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page-container py-12 sm:py-16">
      <Reveal className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Featured products</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/80">
          Hand-picked groceries from our partner stores, fresh and ready for
          your basket.
        </p>
      </Reveal>

      <div className="mt-10">
        {loading ? (
          <ProductSkeletons />
        ) : failed ? (
          <p className="rounded-2xl bg-white p-8 text-center text-ink/80">
            We could not load products right now. Please try again in a moment.
          </p>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl bg-white p-10 text-center">
            <LuPackageOpen size={40} className="text-leaf-light" />
            <p className="mt-3 font-semibold text-leaf">
              No products are available yet
            </p>
            <p className="mt-1 text-sm text-ink/75">
              Please check back soon for fresh arrivals.
            </p>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>

      <Reveal className="mt-10 text-center">
        <Magnetic>
          <Link href="/shop" className="btn-outline px-8 py-3">
            View all products
          </Link>
        </Magnetic>
      </Reveal>
    </section>
  );
}
