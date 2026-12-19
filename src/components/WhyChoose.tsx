import {
  LuBadgePercent,
  LuShieldCheck,
  LuSprout,
  LuTruck,
} from "react-icons/lu";
import Reveal from "./Reveal";

const benefits = [
  {
    icon: LuSprout,
    title: "Fresh and Quality Products",
    text: "Every item is checked by our partner stores so only the freshest groceries reach you.",
  },
  {
    icon: LuBadgePercent,
    title: "Affordable Prices",
    text: "Fair prices and regular discounts help you save on your everyday shopping.",
  },
  {
    icon: LuTruck,
    title: "Fast Home Delivery",
    text: "Order from your phone and get your groceries delivered right to your doorstep.",
  },
  {
    icon: LuShieldCheck,
    title: "Secure Payment System",
    text: "Pay with cash on delivery or securely online with your card.",
  },
];

export default function WhyChoose() {
  return (
    <section className="page-container py-14 sm:py-20">
      <Reveal className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Why choose FreshLeaf?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/80">
          Everything you need for stress-free grocery shopping, in one place.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <Reveal key={benefit.title} delay={index * 0.08} className="h-full">
              <div className="glow-card h-full rounded-3xl bg-white p-6 text-center transition duration-300 hover:-translate-y-1">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf">
                  <Icon size={30} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {benefit.text}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
