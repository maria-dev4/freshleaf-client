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

function FeaturedCard({ product }: { product: Product }) {
  const hasOffer = product.discountPrice > 0;
  return (
    <Link
      href={`/shop/${product._id}`}
      className="group block w-44 shrink-0 rounded-2xl bg-white/90 p-2.5 shadow-md backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-20 overflow-hidden rounded-xl bg-mint">
        <img
          src={product.image}
          alt={product.name}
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
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    let ignore = false;
    Promise.all(
      HERO_CATEGORIES.map((category) =>
        api
          .get("/products", {
            params: { category: category.name, limit: 3, inStock: "true" },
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

  const select = (index: number) => {
    setActive(index);
    progress.set(0);
  };

  const current = HERO_CATEGORIES[active];
  const featured = products[current.name] ?? [];

  return (
    <section
      className="page-container pb-6 pt-5"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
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
            className="relative h-[460px] overflow-hidden rounded-3xl bg-mint md:h-[560px]"
          >
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-x-0 -top-[8%] h-[116%]"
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
                      className="object-cover"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${current.name}`}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                className="absolute inset-0"
              >
                <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] sm:left-6 sm:top-6 md:max-w-md">
                  <motion.div
                    variants={textGroup}
                    className="rounded-3xl border border-white/60 bg-white/55 p-5 shadow-lg backdrop-blur-md sm:p-7"
                  >
                    <motion.span
                      variants={rise}
                      className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-leaf"
                    >
                      <LuTag size={13} />
                      {current.badge}
                    </motion.span>

                    <motion.h1
                      variants={headingVariants}
                      className="mt-3 text-2xl font-bold leading-tight sm:text-3xl"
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
                      className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/80 sm:text-base"
                    >
                      {current.description}
                    </motion.p>

                    <motion.div variants={rise} className="mt-5">
                      <Magnetic>
                        <Link
                          href={`/shop?category=${encodeURIComponent(current.name)}`}
                          className="btn-primary"
                        >
                          {current.button}
                          <LuArrowRight size={18} />
                        </Link>
                      </Magnetic>
                    </motion.div>
                  </motion.div>
                </div>

                <motion.div
                  variants={featuredGroup}
                  className="absolute bottom-4 right-4 hidden gap-3 md:flex"
                >
                  {loading
                    ? [0, 1, 2].map((item) => (
                        <div key={item} className="skeleton h-36 w-44" />
                      ))
                    : featured.map((product) => (
                        <motion.div key={product._id} variants={rise}>
                          <FeaturedCard product={product} />
                        </motion.div>
                      ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/40">
              <motion.div
                style={{ scaleX: progress }}
                className="h-full origin-left bg-peach"
              />
            </div>
          </div>

          <div className="mt-3 flex gap-3 overflow-x-auto pb-2 md:hidden">
            {loading
              ? [0, 1, 2].map((item) => (
                  <div key={item} className="skeleton h-36 w-44 shrink-0" />
                ))
              : featured.map((product) => (
                  <FeaturedCard key={product._id} product={product} />
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
