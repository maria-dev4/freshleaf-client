import Link from "next/link";

const basket = [
  { name: "Heirloom tomatoes", origin: "Hillcrest Farm", price: "$4.20" },
  { name: "Wild rocket", origin: "Riverbend Growers", price: "$2.60" },
  { name: "Sourdough loaf", origin: "Mill & Crumb", price: "$6.00" },
  { name: "Free-range eggs (6)", origin: "Oakhill Pastures", price: "$3.80" },
];

const perks = [
  {
    icon: "🚚",
    title: "Same-day delivery",
    copy: "Order before 2pm and your basket arrives before dinner, chilled and packed to order.",
  },
  {
    icon: "🌱",
    title: "Certified organic",
    copy: "Every farm we work with is inspected and certified organic — no shortcuts, no sprays.",
  },
  {
    icon: "♻️",
    title: "Zero-waste packing",
    copy: "Returnable crates and compostable liners on every order. Leave them out for the next drop.",
  },
];

const categories = [
  {
    emoji: "🥬",
    name: "Fruit & veg",
    items: "120+ seasonal picks",
    price: "from $1.90",
  },
  {
    emoji: "🍞",
    name: "Bakery",
    items: "Sourdough baked at dawn",
    price: "from $4.50",
  },
  {
    emoji: "🥛",
    name: "Dairy & eggs",
    items: "Small herds, free-range",
    price: "from $3.20",
  },
  {
    emoji: "🫙",
    name: "Pantry",
    items: "Grains, oils & preserves",
    price: "from $2.75",
  },
];

const promises = [
  "Picked within 24 hours of delivery",
  "Fair prices paid directly to growers",
  "Reusable crates collected on your next drop",
  "One flat delivery fee, free over $35",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-leaf-950 text-leaf-50">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-leaf-600/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-leaf-400/20 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-leaf-700 bg-leaf-900/60 px-3 py-1 text-xs font-medium tracking-[0.2em] text-leaf-200 uppercase">
              Farm to doorstep
            </p>
            <h1 className="mt-6 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Groceries so fresh they still remember the garden.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-leaf-100/80">
              FreshLeaf works with small farms within a hundred miles of your
              kitchen. Order in the morning, cook with it the same evening.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#products"
                className="inline-flex items-center justify-center rounded-full bg-leaf-400 px-6 py-3 text-sm font-semibold text-leaf-950 transition hover:bg-leaf-300"
              >
                Shop the harvest
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full border border-leaf-700 px-6 py-3 text-sm font-semibold text-leaf-50 transition hover:border-leaf-500 hover:bg-leaf-900/60"
              >
                Create an account
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-leaf-800 pt-6 text-sm">
              <div>
                <dt className="text-leaf-400">Local farms</dt>
                <dd className="mt-1 text-xl font-semibold text-white">
                  1,200+
                </dd>
              </div>
              <div>
                <dt className="text-leaf-400">Delivery window</dt>
                <dd className="mt-1 text-xl font-semibold text-white">24h</dd>
              </div>
              <div>
                <dt className="text-leaf-400">Reusable packing</dt>
                <dd className="mt-1 text-xl font-semibold text-white">98%</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-leaf-800 bg-leaf-900/60 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-leaf-200">
                Today’s harvest
              </p>
              <span className="rounded-full bg-leaf-400/15 px-2.5 py-1 text-xs text-leaf-300">
                Live basket
              </span>
            </div>
            <ul className="mt-5 divide-y divide-leaf-800/80">
              {basket.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-leaf-400">{item.origin}</p>
                  </div>
                  <span className="text-sm font-semibold text-leaf-200">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-leaf-800 pt-4 text-sm">
              <span className="text-leaf-300">Basket total</span>
              <span className="font-semibold text-white">$16.60</span>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <ul className="grid gap-6 md:grid-cols-3">
          {perks.map((perk) => (
            <li
              key={perk.title}
              className="rounded-2xl border border-cream-200 bg-white p-6"
            >
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-50 text-xl"
              >
                {perk.icon}
              </span>
              <h2 className="mt-4 text-lg font-semibold">{perk.title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink-500">
                {perk.copy}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Categories */}
      <section
        id="products"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 pb-20 sm:px-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-leaf-600 uppercase">
              Shop by aisle
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything for the week ahead
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-ink-500">
            Every item is picked to order, so nothing sits in a warehouse
            waiting for a shelf.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li
              key={category.name}
              className="rounded-2xl border border-cream-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-leaf-300 hover:shadow-lg hover:shadow-leaf-900/5"
            >
              <span aria-hidden className="text-3xl">
                {category.emoji}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{category.name}</h3>
              <p className="mt-1 text-sm text-ink-500">{category.items}</p>
              <p className="mt-4 text-sm font-medium text-leaf-700">
                {category.price}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* About */}
      <section
        id="about"
        className="scroll-mt-20 border-y border-cream-200 bg-white"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-leaf-600 uppercase">
              Our story
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Built around the people who grow your food
            </h2>
            <p className="mt-4 leading-7 text-ink-700">
              FreshLeaf started as a weekend market stall and grew into a
              co-operative of growers who wanted a shorter route to the people
              eating their produce. We buy at a fair price, pick to order and
              deliver in reusable crates.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {promises.map((promise) => (
                <li key={promise} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-xs font-bold text-leaf-700"
                  >
                    ✓
                  </span>
                  <span className="text-ink-700">{promise}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="rounded-3xl bg-leaf-50 p-8 sm:p-10">
            <blockquote className="text-lg leading-8 font-medium text-leaf-900">
              “The rocket arrived crisp, the tomatoes smelled like summer, and
              the empty crate was collected on the next delivery. It has changed
              how we shop.”
            </blockquote>
            <figcaption className="mt-6 text-sm text-ink-500">
              <span className="font-semibold text-ink-900">Priya N.</span> —
              weekly customer since 2024
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl bg-leaf-600 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Your first delivery is on us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-leaf-50/90">
            Free delivery on every order over $35. Whether you are shopping for
            the family or running a store, one account covers it all.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-leaf-800 transition hover:bg-leaf-50"
            >
              Create an account
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
