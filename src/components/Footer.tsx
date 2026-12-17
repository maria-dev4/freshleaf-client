import Link from "next/link";

const shopLinks = [
  { href: "/#products", label: "Fruit & veg" },
  { href: "/#products", label: "Bakery" },
  { href: "/#products", label: "Dairy & eggs" },
  { href: "/#products", label: "Pantry" },
];

const companyLinks = [
  { href: "/#about", label: "Our story" },
  { href: "/login", label: "Sign in" },
  { href: "/register", label: "Create account" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-leaf-900 bg-leaf-950 text-leaf-100"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf-600 text-base text-white"
            >
              🌿
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">
              FreshLeaf
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-leaf-200/80">
            A small team, a short supply chain and a weekly basket that lands on
            your doorstep the same day it leaves the farm.
          </p>
          <p className="mt-6 text-xs text-leaf-400">
            Open Monday to Saturday, 7am – 8pm
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className="text-sm font-semibold text-white">Shop</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-leaf-200/80 transition hover:text-leaf-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <nav aria-label="Company">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-leaf-200/80 transition hover:text-leaf-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <h2 className="mt-8 text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-leaf-200/80">
            <li>
              <a
                href="mailto:hello@freshleaf.example"
                className="transition hover:text-leaf-300"
              >
                hello@freshleaf.example
              </a>
            </li>
            <li>
              <a
                href="tel:+15550102030"
                className="transition hover:text-leaf-300"
              >
                +1 (555) 010-2030
              </a>
            </li>
            <li>42 Market Lane, Portland</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-leaf-900">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-leaf-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 FreshLeaf. Grown with care.</p>
          <p>Made for people who read the label.</p>
        </div>
      </div>
    </footer>
  );
}
