"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";
import { LuArrowRight, LuLeaf, LuSprout, LuTag } from "react-icons/lu";
import api from "@/lib/api";
import { HERO_CATEGORIES } from "@/lib/categories";
import { Product } from "@/lib/types";
import Magnetic from "./Magnetic";

const SLIDE_TIME = 6000;
const TICK = 50;

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 1.12 },
  show: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } },
};

const textGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.5 } },
};

const featuredGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.95 } },
};

const headingVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const wordVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.6, ease: "easeOut" } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function FeaturedCard({
  product,
  className = "w-44 shrink-0",
}: {
  product: Product;
  className?: string;
}) {
  const hasOffer = product.discountPrice > 0;
  return (
    <Link
      href={`/shop/${product._id}`}
      className={`group block rounded-2xl bg-white/90 p-2.5 shadow-md backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      <div className="h-20 overflow-hidden rounded-xl bg-mint">
        <img
          src={product.image}
          alt=" "
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <p className="mt-2 truncate text-sm font-semibold text-leaf">
        {product.name}
      </p>
      <p className="text-xs text-ink/75">{product.unit}</p>
      <p className="mt-0.5 text-sm font-bold text-leaf">
        ৳{product.finalPrice}
        {hasOffer && (
          <span className="ml-1.5 text-xs font-normal text-ink/40 line-through">
            ৳{product.price}
          </span>
        )}
      </p>
    </Link>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [products, setProducts] = useState<Record<string, Product[]>>({});
  const [loading, setLoading] = useState(true);
  const progress = useMotionValue(0);
  const paused = useRef(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  useEffect(() => {
    let ignore = false;
    Promise.all(
      HERO_CATEGORIES.map((category) =>
        api
          .get("/products", {
            params: { category: category.name, limit: 4, inStock: "true" },
          })
          .then(
            (res) => [category.name, res.data.products as Product[]] as const,
          )
          .catch(() => [category.name, [] as Product[]] as const),
      ),
    ).then((entries) => {
      if (ignore) return;
      setProducts(Object.fromEntries(entries));
      setLoading(false);
    });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (paused.current) return;
      const next = progress.get() + TICK / SLIDE_TIME;
      if (next >= 1) {
        progress.set(0);
        setActive((current) => (current + 1) % HERO_CATEGORIES.length);
      } else {
        progress.set(next);
      }
    }, TICK);
    return () => clearInterval(timer);
  }, [progress]);

  useEffect(() => {
    paused.current = false;
  }, [active]);

  const select = (index: number) => {
    paused.current = false;
    setActive(index);
    progress.set(0);
  };

  const current = HERO_CATEGORIES[active];
  const featured = products[current.name] ?? [];

  return (
    <section className="page-container pb-6 pt-5">
      <div className="grid gap-4 lg:grid-cols-[17rem_1fr]">
        <div className="flex gap-2 overflow-x-auto rounded-3xl bg-white/70 p-2 lg:flex-col lg:overflow-visible lg:p-3">
          {HERO_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            const isActive = index === active;
            return (
              <button
                key={category.name}
                onClick={() => select(index)}
                aria-pressed={isActive}
                className={`relative shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "text-leaf"
                    : "text-ink/80 hover:bg-mint hover:text-leaf"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-active-category"
                    className="absolute inset-0 rounded-xl bg-primary shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3 whitespace-nowrap">
                  <Icon size={20} />
                  {category.short}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <div
            ref={bannerRef}
            className="relative min-h-[460px] overflow-hidden rounded-3xl bg-mint pb-16 md:min-h-[520px] md:pb-24"
          >
            <motion.div
              style={{ y: imageY }}
              className="absolute -inset-[8%]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`image-${current.name}`}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.3 } }}
                  className="absolute inset-0"
                >
                  <motion.div
                    variants={imageVariants}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt=""
                      fill
                      priority={active === 0}
                      sizes="(max-width: 1024px) 100vw, 900px"
                      className="object-cover object-right"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-mint from-30% via-mint/85 via-50% to-transparent max-md:bg-gradient-to-b max-md:from-mint max-md:via-mint/85 max-md:to-mint/40"
            />

            <div className="relative z-10 flex min-h-[460px] items-center p-6 sm:p-10 md:min-h-[520px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${current.name}`}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  className="max-w-xl md:max-w-[50%]"
                >
                  <motion.div variants={textGroup}>
                    <motion.span
                      variants={rise}
                      className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-leaf"
                    >
                      <LuTag size={13} />
                      {current.badge}
                    </motion.span>

                    <motion.h1
                      variants={headingVariants}
                      className="mt-3 text-2xl font-bold leading-tight text-leaf sm:text-3xl"
                    >
                      {current.heading.split(" ").map((word, index) => (
                        <span
                          key={index}
                          className="mr-2 inline-block overflow-hidden align-bottom"
                        >
                          <motion.span
                            variants={wordVariants}
                            className="inline-block"
                          >
                            {word}
                          </motion.span>
                        </span>
                      ))}
                    </motion.h1>

                    <motion.p
                      variants={rise}
                      className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/85 sm:text-base"
                    >
                      {current.description}
                    </motion.p>

                    <motion.div variants={rise} className="mt-5">
                      <div
                        className="inline-block"
                        onMouseEnter={() => {
                          paused.current = true;
                        }}
                        onMouseLeave={() => {
                          paused.current = false;
                        }}
                      >
                        <Magnetic>
                          <Link
                            href={`/shop?category=${encodeURIComponent(current.name)}`}
                            className="btn-primary"
                          >
                            {current.button}
                            <LuArrowRight size={18} />
                          </Link>
                        </Magnetic>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-6 top-6 hidden text-primary/50 md:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <LuLeaf size={64} className="-rotate-12" />
            </motion.div>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute bottom-8 left-10 hidden text-primary/50 md:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <LuSprout size={56} className="rotate-12" />
            </motion.div>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute right-8 top-10 hidden text-primary/50 md:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <LuLeaf size={90} className="rotate-45" />
            </motion.div>

            <div className="absolute inset-x-0 top-0 h-1 bg-white/40">
              <motion.div
                style={{ scaleX: progress }}
                className="h-full origin-left bg-peach"
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`featured-${current.name}`}
              variants={featuredGroup}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              className="relative z-10 -mt-14 px-3 md:px-8"
            >
              <div
                className="hidden grid-cols-4 gap-3 md:grid"
                onMouseEnter={() => {
                  paused.current = true;
                }}
                onMouseLeave={() => {
                  paused.current = false;
                }}
              >
                {loading
                  ? [0, 1, 2, 3].map((item) => (
                      <div key={item} className="skeleton h-36" />
                    ))
                  : featured.map((product) => (
                      <motion.div key={product._id} variants={rise}>
                        <FeaturedCard product={product} className="w-full" />
                      </motion.div>
                    ))}
              </div>

              <div
                className="flex gap-3 overflow-x-auto pb-2 md:hidden"
                onMouseEnter={() => {
                  paused.current = true;
                }}
                onMouseLeave={() => {
                  paused.current = false;
                }}
              >
                {loading
                  ? [0, 1, 2, 3].map((item) => (
                      <div key={item} className="skeleton h-36 w-44 shrink-0" />
                    ))
                  : featured.map((product) => (
                      <FeaturedCard key={product._id} product={product} />
                    ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
