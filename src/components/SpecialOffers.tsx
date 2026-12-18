"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LuBadgePercent } from "react-icons/lu";
import api from "@/lib/api";
import { Product } from "@/lib/types";
import Reveal from "./Reveal";

export default function SpecialOffers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products/offers")
      .then((res) => setProducts(res.data.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-mint">
      <div className="page-container py-14 sm:py-20">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 text-sm font-semibold text-leaf">
            <LuBadgePercent size={16} />
            Limited time deals
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Special offers
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/80">
            Save more on everyday groceries with these active discounts.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loading &&
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="skeleton h-80" />
            ))}

          {!loading && products.length === 0 && (
            <p className="col-span-full rounded-2xl bg-white p-8 text-center text-ink/80">
              No special offers are running right now. New deals are coming
              soon.
            </p>
          )}

          {products.map((product, index) => {
            const percent = Math.round(
              (1 - product.discountPrice / product.price) * 100,
            );
            const saved = product.price - product.discountPrice;
            return (
              <Reveal
                key={product._id}
                delay={(index % 4) * 0.08}
                className="h-full"
              >
                <div className="glow-card shine group flex h-full flex-col rounded-3xl bg-white p-3 transition duration-300 hover:-translate-y-1.5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-peach px-3 py-1 text-sm font-bold text-leaf">
                      -{percent}% OFF
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-1 pt-3">
                    <h3 className="line-clamp-1 text-base font-semibold">
                      {product.name}
                    </h3>
                    <p className="text-xs text-ink/75">
                      {product.unit} · {product.storeName}
                    </p>
                    <p className="mt-2 text-xl font-bold text-leaf">
                      ৳{product.discountPrice}
                      <span className="ml-2 text-sm font-normal text-ink/40 line-through">
                        ৳{product.price}
                      </span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-orange-600">
                      You save ৳{saved}
                    </p>
                    <Link
                      href={`/shop/${product._id}`}
                      className="btn-primary mt-auto w-full"
                      style={{ marginTop: "1rem" }}
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
