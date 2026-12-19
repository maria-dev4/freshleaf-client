import { Suspense } from "react";
import ShopView from "@/components/ShopView";
import WaveDivider from "@/components/WaveDivider";
import { ProductSkeletons } from "@/components/ProductGrid";

export const metadata = { title: "Shop | FreshLeaf" };

export default function ShopPage() {
  return (
    <>
      <section className="bg-mint">
        <div className="page-container pb-6 pt-12 text-center sm:pt-16">
          <h1 className="text-3xl font-bold sm:text-5xl">
            Shop fresh groceries
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-ink/80">
            Search, filter and pick everything your kitchen needs from our
            partner stores.
          </p>
        </div>
      </section>
      <WaveDivider
        variant="organic"
        bg="var(--color-mint)"
        fill="var(--color-cream)"
      />
      <Suspense
        fallback={
          <div className="page-container py-10">
            <ProductSkeletons count={6} cols="sm:grid-cols-2 xl:grid-cols-3" />
          </div>
        }
      >
        <ShopView />
      </Suspense>
    </>
  );
}
