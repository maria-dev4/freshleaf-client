import { Product } from "@/lib/types";
import Reveal from "./Reveal";
import ProductCard from "./ProductCard";

export function ProductSkeletons({ count = 8 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton h-[26rem]" />
      ))}
    </div>
  );
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => (
        <Reveal key={product._id} delay={(index % 4) * 0.08} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
