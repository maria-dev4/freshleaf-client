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
import { LuArrowRight, LuTag } from "react-icons/lu";
import api from "@/lib/api";
import { HERO_CATEGORIES } from "@/lib/categories";
import { Product } from "@/lib/types";
import Magnetic from "./Magnetic";

const SLIDE_TIME = 6000;
const TICK = 50;

const SIDEBAR_LABELS: Record<string, string> = {
  "Rice & Essentials": "Rice & Grains",
  "Snacks & Beverages": "Quick Bites",
};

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
  className = "w-40 shrink-0",
}: {
  product: Product;
  className?: string;
}) {
  const hasOffer = product.discountPrice > 0;
  const percent = hasOffer
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;
  return (
    <div
      className={`group relative flex max-w-[14rem] flex-col justify-self-center overflow-hidden rounded-2xl border border-white/60 bg-gradient-to-br from-white/80 via-white/55 to-mint/45 p-2 shadow-[0_12px_32px_-4px_rgba(64,91,53,0.18),0_2px_8px_rgba(64,91,53,0.10)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-1.5 hover:border-white/80 hover:shadow-[0_20px_44px_-6px_rgba(64,91,53,0.24),0_4px_12px_rgba(64,91,53,0.12)] ${className}`}
    >
      <Link
        href={`/shop/${product._id}`}
        aria-label={product.name}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      />

      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-mint/70">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        {hasOffer && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-peach px-1.5 py-0.5 text-[10px] font-bold text-leaf shadow-sm">
            -{percent}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center px-0.5 pb-0.5 pt-2 text-center">
        <p className="w-full truncate text-center text-[13px] font-semibold text-leaf">
          {product.name}
        </p>
        <p className="mt-0.5 text-center text-[11px] text-ink/70">
          {product.unit}
        </p>
        <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-1 text-center text-[13px] font-bold text-leaf">
          <span>৳{product.finalPrice}</span>
          {hasOffer && (
            <span className="text-[11px] font-normal text-ink/40 line-through">
              ৳{product.price}
            </span>
          )}
        </p>
      </div>
    </div>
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
  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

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
      <div className="grid gap-4 lg:grid-cols-[9rem_1fr] lg:gap-3">
        <div className="flex gap-2 overflow-x-auto rounded-3xl bg-white/70 p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible lg:p-2">
          {HERO_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            const isActive = index === active;
            const label = SIDEBAR_LABELS[category.short] ?? category.short;
            return (
              <button
                key={category.name}
                onClick={() => select(index)}
                aria-pressed={isActive}
                className={`relative shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors lg:px-1.5 lg:py-2.5 ${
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
                <span className="relative z-10 flex flex-nowrap items-center gap-3 whitespace-nowrap lg:gap-1.5">
                  <Icon size={20} className="h-5 w-5 shrink-0 lg:h-[18px] lg:w-[18px]" />
                  <span className="whitespace-nowrap">{label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0">
          <div
            ref={bannerRef}
            className="relative flex min-h-[320px] flex-col overflow-hidden rounded-3xl bg-leaf max-[359px]:min-h-[350px] md:min-h-[560px]"
          >
            <div className="absolute inset-0 z-0 w-full overflow-hidden md:z-auto md:block md:h-auto">
              <motion.div
                style={{ y: imageY }}
                className="absolute -inset-[6%]"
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
                        className="object-cover object-[78%_50%] md:object-center"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[78%] backdrop-blur-[2px] [mask-image:linear-gradient(to_right,black_20%,transparent)] [-webkit-mask-image:linear-gradient(to_right,black_20%,transparent)] md:hidden"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[2] md:hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(30,58,34,0.86) 0%, rgba(42,74,40,0.80) 28%, rgba(58,92,48,0.66) 52%, rgba(70,105,56,0.44) 68%, rgba(82,116,64,0.20) 82%, rgba(82,116,64,0.04) 94%, rgba(82,116,64,0) 100%)",
              }}
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-full backdrop-blur-lg md:block md:w-[58%] md:backdrop-blur-xl [mask-image:linear-gradient(to_right,black_30%,transparent)] [-webkit-mask-image:linear-gradient(to_right,black_30%,transparent)] max-md:[mask-image:linear-gradient(to_top,black_35%,transparent)] max-md:[-webkit-mask-image:linear-gradient(to_top,black_35%,transparent)]"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-full bg-gradient-to-r from-leaf/85 via-leaf/50 to-transparent md:block md:w-[60%] max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:h-[78%] max-md:w-full max-md:bg-gradient-to-t max-md:from-leaf/85 max-md:via-leaf/50 max-md:to-transparent"
            />

            <div className="relative z-10 flex items-center px-5 pb-11 pt-5 sm:px-8 md:min-h-[560px] md:items-center md:py-10 md:pb-24 md:pl-8 md:pr-10 lg:pl-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${current.name}`}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  className="w-[68%] sm:w-[56%] md:w-full md:max-w-[48%]"
                >
                  <motion.div variants={textGroup}>
                    <motion.span
                      variants={rise}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md max-md:whitespace-nowrap md:border-white/40 md:bg-white/20 md:text-white md:backdrop-blur-md"
                    >
                      <LuTag size={13} />
                      {current.badge}
                    </motion.span>

                    <motion.h1
                      variants={headingVariants}
                      className="mt-3 text-balance font-sans text-2xl font-bold leading-tight !text-white [text-shadow:0_2px_14px_rgba(10,25,12,0.55)] sm:text-4xl md:max-w-[22ch] md:!text-[#FFFFFF] md:text-3xl md:drop-shadow md:[text-shadow:0_1px_12px_rgba(0,0,0,0.3)]"
                    >
                      {current.heading.split(" ").map((word, index) => (
                        <span
                          key={index}
                          className="mr-2 inline-block overflow-hidden align-bottom pb-1 -mb-1"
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
                      className="mt-3 line-clamp-2 text-balance font-sans text-sm font-normal leading-relaxed text-white/85 [text-shadow:0_1px_10px_rgba(10,25,12,0.5)] sm:text-base md:max-w-lg md:text-base md:text-[#F1F5ED] md:[text-shadow:0_1px_10px_rgba(0,0,0,0.25)]"
                    >
                      {current.description}
                    </motion.p>

                    <motion.div variants={rise} className="mt-5">
                      <div
                        className="block w-full sm:inline-block sm:w-auto"
                        onMouseEnter={() => {
                          paused.current = true;
                        }}
                        onMouseLeave={() => {
                          paused.current = false;
                        }}
                      >
                        <Magnetic className="block w-full sm:inline-block sm:w-auto">
                          <Link
                            href={`/shop?category=${encodeURIComponent(current.name)}`}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-transparent bg-peach px-4 py-3 font-sans font-semibold text-ink transition hover:bg-sun max-md:whitespace-nowrap sm:w-auto sm:px-6 md:border-white/40 md:bg-white/20 md:text-white md:backdrop-blur-md md:hover:bg-white/30"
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

            <div className="absolute inset-x-0 top-0 z-20 h-1 bg-white/40">
              <motion.div
                style={{ scaleX: progress }}
                className="h-full origin-left bg-peach"
              />
            </div>

            <div className="absolute bottom-3 left-5 z-20 flex items-center gap-0.5 sm:left-8 md:hidden">
              {HERO_CATEGORIES.map((category, index) => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => select(index)}
                  aria-label={`Show ${category.short}`}
                  aria-current={index === active ? "true" : undefined}
                  className="flex h-5 items-center px-0.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      index === active ? "w-5 bg-white" : "w-1.5 bg-white/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`featured-${current.name}`}
              variants={featuredGroup}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              className="relative z-10 mt-5 px-0 md:-mt-14 md:px-8"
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
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
