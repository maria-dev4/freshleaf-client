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
import { LuArrowRight, LuShoppingCart, LuTag } from "react-icons/lu";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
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
  className = "w-40 shrink-0",
}: {
  product: Product;
  className?: string;
}) {
  const { addToCart } = useCart();
  const imageRef = useRef<HTMLImageElement>(null);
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
          ref={imageRef}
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

      <div className="flex flex-1 flex-col px-0.5 pb-0.5 pt-2">
        <p className="truncate text-[13px] font-semibold text-leaf">
          {product.name}
        </p>
        <p className="mt-0.5 text-[11px] text-ink/70">{product.unit}</p>
        <div className="mt-1.5 flex items-end justify-between gap-1.5">
          <p className="text-[13px] font-bold text-leaf">
            ৳{product.finalPrice}
            {hasOffer && (
              <span className="ml-1 text-[11px] font-normal text-ink/40 line-through">
                ৳{product.price}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              addToCart(product, imageRef.current);
            }}
            aria-label={`Add ${product.name} to cart`}
            className="relative z-20 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-leaf text-cream shadow-sm transition duration-300 hover:scale-105 hover:bg-leaf/90 active:scale-95"
          >
            <LuShoppingCart size={14} />
          </button>
        </div>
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
      <div className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-3">
        <div className="flex gap-2 overflow-x-auto rounded-3xl bg-white/70 p-2 lg:flex-col lg:overflow-visible lg:p-2">
          {HERO_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            const isActive = index === active;
            return (
              <button
                key={category.name}
                onClick={() => select(index)}
                aria-pressed={isActive}
                className={`relative shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors lg:px-3 lg:py-2.5 ${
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
                <span className="relative z-10 flex items-center gap-3 whitespace-nowrap lg:gap-2.5">
                  <Icon size={20} className="h-5 w-5 lg:h-[18px] lg:w-[18px]" />
                  {category.short}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <div
            ref={bannerRef}
            className="relative min-h-[480px] overflow-hidden rounded-3xl bg-leaf md:min-h-[560px]"
          >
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
                      className="object-cover object-center"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[58%] backdrop-blur-lg md:backdrop-blur-xl [mask-image:linear-gradient(to_right,black_30%,transparent)] [-webkit-mask-image:linear-gradient(to_right,black_30%,transparent)] max-md:[mask-image:linear-gradient(to_top,black_35%,transparent)] max-md:[-webkit-mask-image:linear-gradient(to_top,black_35%,transparent)]"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[60%] bg-gradient-to-r from-leaf/85 via-leaf/50 to-transparent max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:h-[78%] max-md:w-full max-md:bg-gradient-to-t max-md:from-leaf/85 max-md:via-leaf/50 max-md:to-transparent"
            />

            <div className="relative z-10 flex min-h-[480px] items-end p-6 pb-20 sm:p-10 sm:pb-20 md:min-h-[560px] md:items-center md:py-10 md:pb-24 md:pl-8 md:pr-10 lg:pl-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`content-${current.name}`}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  className="max-w-2xl md:max-w-[48%]"
                >
                  <motion.div variants={textGroup}>
                    <motion.span
                      variants={rise}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md"
                    >
                      <LuTag size={13} />
                      {current.badge}
                    </motion.span>

                    <motion.h1
                      variants={headingVariants}
                      className="mt-3 max-w-[20ch] text-balance text-2xl font-bold leading-tight !text-white drop-shadow [text-shadow:0_2px_18px_rgba(64,91,53,0.5)] sm:max-w-[22ch] sm:text-3xl"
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
                      className="mt-3 max-w-md line-clamp-3 text-sm leading-relaxed text-white/90 [text-shadow:0_1px_12px_rgba(64,91,53,0.5)] sm:text-base"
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
                            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-6 py-3 font-semibold text-white backdrop-blur-md transition hover:bg-white/30"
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
