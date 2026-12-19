import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturesSection from "@/components/FeaturesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import SpecialOffers from "@/components/SpecialOffers";
import WhyChoose from "@/components/WhyChoose";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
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
      <WaveDivider
        variant="gentle"
        bg="var(--color-mint)"
        fill="var(--color-cream)"
      />
      <WhyChoose />
      <WaveDivider
        variant="organic"
        bg="var(--color-cream)"
        fill="var(--color-mint)"
      />
      <HowItWorks />
      <WaveDivider
        variant="uneven"
        bg="var(--color-mint)"
        fill="var(--color-cream)"
      />
      <Testimonials />
    </>
  );
}
