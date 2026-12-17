import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { LuLeaf, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

const socials = [
  { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { icon: FaXTwitter, label: "X", href: "https://x.com" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-leaf text-white">
      <div className="page-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
              <img src="/icon.svg" alt="FreshLeaf" className="h-8 w-8" />
            </span>
            <span className="font-heading text-xl font-semibold">
              FreshLeaf
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Fresh groceries from trusted local stores, delivered to your door.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-base font-semibold">Quick links</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white">
                Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white">
                Register
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-semibold">Contact</h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-center gap-2">
              <LuMapPin size={16} /> Cumilla, Bangladesh
            </li>
            <li className="flex items-center gap-2">
              <LuPhone size={16} /> +880 1700 000000
            </li>
            <li className="flex items-center gap-2">
              <LuMail size={16} /> support@freshleaf.com
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-semibold">Follow us</h3>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-sun"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-sm text-white/70">
        © {new Date().getFullYear()} FreshLeaf. All rights reserved.
      </div>
    </footer>
  );
}
