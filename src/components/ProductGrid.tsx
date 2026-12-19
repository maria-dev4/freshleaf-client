import { Product } from "@/lib/types";
import Reveal from "./Reveal";
import ProductCard from "./ProductCard";

const defaultCols = "sm:grid-cols-2 lg:grid-cols-4";

export function ProductSkeletons({
  count = 8,
  cols = defaultCols,
}: {
  count?: number;
  cols?: string;
}) {
  return (
    <div className={`grid gap-5 ${cols}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton h-[26rem]" />
      ))}
    </div>
  );
}

export default function ProductGrid({
  products,
  cols = defaultCols,
}: {
  products: Product[];
  cols?: string;
}) {
  return (
    <div className={`grid gap-5 ${cols}`}>
      {products.map((product, index) => (
        <Reveal key={product._id} delay={(index % 4) * 0.08} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
