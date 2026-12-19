import {
  LuCreditCard,
  LuSearch,
  LuShoppingCart,
  LuTruck,
} from "react-icons/lu";
import Reveal from "./Reveal";

const steps = [
  {
    icon: LuSearch,
    title: "Browse and search",
    text: "Explore partner stores and find the groceries you need.",
  },
  {
    icon: LuShoppingCart,
    title: "Add to cart",
    text: "Pick your items and adjust quantities in your cart.",
  },
  {
    icon: LuCreditCard,
    title: "Checkout securely",
    text: "Enter your address and pay online or in cash.",
  },
  {
    icon: LuTruck,
    title: "Get it delivered",
    text: "Track your order until it arrives at your door.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-mint">
      <div className="page-container py-14 sm:py-20">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How FreshLeaf works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/80">
            Four simple steps from your screen to your kitchen.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.1} className="h-full">
                <li className="relative h-full rounded-3xl bg-white p-6">
                  <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-peach text-sm font-bold text-ink">
                    {index + 1}
                  </span>
                  <span className="mt-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-leaf">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {step.text}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
