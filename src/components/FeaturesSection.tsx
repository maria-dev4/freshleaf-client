import Link from "next/link";
import { LuBadgeCheck, LuSprout, LuTruck } from "react-icons/lu";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const features = [
  {
    no: "01",
    icon: LuSprout,
    title: "Freshness You Can Trust",
    text: "Carefully selected fresh groceries to bring quality and freshness to your everyday meals.",
  },
  {
    no: "02",
    icon: LuTruck,
    title: "Easy & Convenient Shopping",
    text: "Shop your daily essentials anytime and get everything delivered right to your doorstep.",
  },
  {
    no: "03",
    icon: LuBadgeCheck,
    title: "Quality at Fair Prices",
    text: "Enjoy quality products at reasonable prices, with a shopping experience you can trust.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-secondary">
      <div className="page-container py-14 text-center sm:py-20">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Everything fresh, delivered right to your door
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 text-left md:grid-cols-3 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.no} delay={index * 0.12}>
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream text-leaf shadow-sm">
                    <Icon size={26} />
                  </span>
                  <h3 className="text-lg font-semibold leading-snug">
                    <span className="mr-1 text-leaf-light">{feature.no}.</span>
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-4 leading-relaxed text-ink/80">
                  {feature.text}
                </p>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12">
          <Magnetic>
            <Link href="/shop" className="btn-primary px-9 py-3.5 text-base">
              Explore FreshLeaf
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
