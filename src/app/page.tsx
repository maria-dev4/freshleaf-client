import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturesSection from "@/components/FeaturesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import SpecialOffers from "@/components/SpecialOffers";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <WaveDivider
        variant="gentle"
        bg="var(--color-cream)"
        fill="var(--color-secondary)"
      />
      <FeaturesSection />
      <WaveDivider
        variant="organic"
        bg="var(--color-secondary)"
        fill="var(--color-cream)"
      />
      <FeaturedProducts />
      <WaveDivider
        variant="uneven"
        bg="var(--color-cream)"
        fill="var(--color-mint)"
      />
      <SpecialOffers />
    </>
  );
}
