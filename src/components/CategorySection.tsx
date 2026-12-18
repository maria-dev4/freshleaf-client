"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { HERO_CATEGORIES } from "@/lib/categories";
import Reveal from "./Reveal";

export default function CategorySection() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    api
      .get("/products/meta")
      .then((res) => {
        const next: Record<string, number> = {};
        res.data.categories.forEach((item: { name: string; count: number }) => {
          next[item.name] = item.count;
        });
        setCounts(next);
      })
      .catch(() => setCounts({}));
  }, []);

  return (
    <section className="page-container py-12 sm:py-16">
      <Reveal className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Shop by category</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/70">
          Pick a category and jump straight to the freshest picks.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {HERO_CATEGORIES.map((category, index) => {
          const Icon = category.icon;
          return (
            <Reveal key={category.name} delay={index * 0.05}>
              <Link
                href={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group flex h-full flex-col items-center rounded-3xl border border-primary/40 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_0_4px_rgba(168,197,138,0.3)]"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf transition duration-300 group-hover:scale-110 group-hover:bg-primary">
                  <Icon size={30} />
                </span>
                <h3 className="mt-4 text-base font-semibold sm:text-lg">
                  {category.short}
                </h3>
                <p className="mt-1 text-sm text-ink/60">
                  {counts === null
                    ? "\u00A0"
                    : `${counts[category.name] ?? 0} items`}
                </p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
