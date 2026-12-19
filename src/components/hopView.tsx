"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LuPackageSearch,
  LuSearch,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";
import api from "@/lib/api";
import { Product } from "@/lib/types";
import ProductGrid, { ProductSkeletons } from "./ProductGrid";
import Pagination from "./Pagination";

type Meta = {
  categories: { name: string; count: number }[];
  stores: { _id: string; name: string }[];
};

type Result = {
  products: Product[];
  total: number;
  page: number;
  pages: number;
};

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

const shopCols = "sm:grid-cols-2 xl:grid-cols-3";

export default function ShopView() {
  const router = useRouter();
  const params = useSearchParams();
  const gridTop = useRef<HTMLDivElement>(null);

  const query = params.toString();
  const category = params.get("category") || "";
  const search = params.get("search") || "";
  const store = params.get("store") || "";
  const sort = params.get("sort") || "newest";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const inStock = params.get("inStock") === "true";
  const onSale = params.get("onSale") === "true";

  const [meta, setMeta] = useState<Meta | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchText, setSearchText] = useState(search);
  const [minInput, setMinInput] = useState(minPrice);
  const [maxInput, setMaxInput] = useState(maxPrice);

  const hasFilters = Boolean(
    search || category || store || minPrice || maxPrice || inStock || onSale,
  );

  const updateParams = useCallback(
    (changes: Record<string, string>) => {
      const next = new URLSearchParams(params.toString());
      Object.entries(changes).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });
      if (!("page" in changes)) next.delete("page");
      const text = next.toString();
      router.replace(text ? `/shop?${text}` : "/shop", { scroll: false });
    },
    [params, router],
  );

  useEffect(() => {
    api
      .get("/products/meta")
      .then((res) => setMeta(res.data))
      .catch(() => setMeta({ categories: [], stores: [] }));
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setFailed(false);
    api
      .get("/products", {
        params: Object.fromEntries(new URLSearchParams(query)),
      })
      .then((res) => {
        if (!ignore) setResult(res.data);
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [query]);

  useEffect(() => {
    setSearchText(search);
  }, [search]);

  useEffect(() => {
    setMinInput(minPrice);
    setMaxInput(maxPrice);
  }, [minPrice, maxPrice]);

  useEffect(() => {
    if (searchText.trim() === search) return;
    const timer = setTimeout(
      () => updateParams({ search: searchText.trim() }),
      450,
    );
    return () => clearTimeout(timer);
  }, [searchText, search, updateParams]);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    updateParams({ search: searchText.trim() });
  };

  const applyPrice = (event: FormEvent) => {
    event.preventDefault();
    updateParams({ minPrice: minInput.trim(), maxPrice: maxInput.trim() });
  };

  const clearAll = () => {
    setSearchText("");
    router.replace("/shop", { scroll: false });
  };

  const changePage = (page: number) => {
    gridTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    updateParams({ page: String(page) });
  };

  const products = result?.products ?? [];

  const categoryButton = (active: boolean) =>
    `flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
      active ? "bg-primary text-ink" : "text-ink/80 hover:bg-mint"
    }`;

  return (
    <section className="page-container py-8 sm:py-10">
      <div ref={gridTop} className="scroll-mt-24" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <form onSubmit={submitSearch} className="relative flex-1">
          <LuSearch
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/60"
          />
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by product, category or store"
            aria-label="Search products"
            className="input-field !pl-11"
          />
        </form>

        <div className="flex gap-3">
          <select
            value={sort}
            onChange={(e) =>
              updateParams({
                sort: e.target.value === "newest" ? "" : e.target.value,
              })
            }
            aria-label="Sort products"
            className="input-field sm:w-52"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowFilters((open) => !open)}
            className="btn-outline shrink-0 lg:hidden"
            aria-expanded={showFilters}
          >
            <LuSlidersHorizontal size={16} />
            Filters
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside
          className={`${showFilters ? "block" : "hidden"} space-y-6 lg:block`}
        >
          <div className="rounded-3xl border border-primary/40 bg-white p-4">
            <h2 className="mb-3 text-base font-semibold">Category</h2>
            <div className="space-y-1">
              <button
                onClick={() => updateParams({ category: "" })}
                className={categoryButton(!category)}
              >
                All categories
              </button>
              {meta?.categories.map((item) => (
                <button
                  key={item.name}
                  onClick={() => updateParams({ category: item.name })}
                  className={categoryButton(category === item.name)}
                >
                  <span>{item.name}</span>
                  <span className="text-xs text-ink/70">{item.count}</span>
                </button>
              ))}
              {!meta && <div className="skeleton h-40" />}
            </div>
          </div>

          <div className="rounded-3xl border border-primary/40 bg-white p-4">
            <h2 className="mb-3 text-base font-semibold">Price range (৳)</h2>
            <form onSubmit={applyPrice} className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  placeholder="Min"
                  aria-label="Minimum price"
                  className="input-field !px-3 !py-2"
                />
                <span className="text-ink/60">-</span>
                <input
                  type="number"
                  min={0}
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  placeholder="Max"
                  aria-label="Maximum price"
                  className="input-field !px-3 !py-2"
                />
              </div>
              <button type="submit" className="btn-outline w-full !py-2">
                Apply
              </button>
            </form>
          </div>

          <div className="space-y-3 rounded-3xl border border-primary/40 bg-white p-4">
            <h2 className="text-base font-semibold">More filters</h2>
            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) =>
                  updateParams({ inStock: e.target.checked ? "true" : "" })
                }
                className="h-4 w-4 accent-[#567544]"
              />
              In stock only
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={onSale}
                onChange={(e) =>
                  updateParams({ onSale: e.target.checked ? "true" : "" })
                }
                className="h-4 w-4 accent-[#567544]"
              />
              On sale only
            </label>
            <div>
              <label
                htmlFor="store-filter"
                className="mb-1.5 block text-sm font-medium"
              >
                Store
              </label>
              <select
                id="store-filter"
                value={store}
                onChange={(e) => updateParams({ store: e.target.value })}
                className="input-field !py-2"
              >
                <option value="">All stores</option>
                {meta?.stores.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasFilters && (
            <button onClick={clearAll} className="btn-outline w-full">
              <LuX size={16} />
              Clear all filters
            </button>
          )}
        </aside>

        <div>
          {!loading && !failed && (
            <p className="mb-4 text-sm text-ink/80">
              Showing {products.length} of {result?.total ?? 0} products
            </p>
          )}

          {loading ? (
            <ProductSkeletons count={6} cols={shopCols} />
          ) : failed ? (
            <div className="rounded-3xl bg-white p-10 text-center">
              <p className="font-semibold text-leaf">
                We could not load the products
              </p>
              <p className="mt-1 text-sm text-ink/75">
                Please check your connection and try again.
              </p>
              <button
                onClick={() => updateParams({})}
                className="btn-primary mt-5"
              >
                Try again
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
              <LuPackageSearch size={44} className="text-leaf-light" />
              <p className="mt-3 text-lg font-semibold text-leaf">
                {hasFilters
                  ? "No products found"
                  : "No products are available yet"}
              </p>
              <p className="mt-1 max-w-sm text-sm text-ink/75">
                {hasFilters
                  ? "Try a different search or remove some filters to see more groceries."
                  : "Please check back soon for fresh arrivals."}
              </p>
              {hasFilters && (
                <button onClick={clearAll} className="btn-primary mt-5">
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <>
              <ProductGrid products={products} cols={shopCols} />
              <Pagination
                page={result?.page ?? 1}
                pages={result?.pages ?? 1}
                onChange={changePage}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
