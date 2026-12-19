"use client";

import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const buildPages = (page: number, pages: number) => {
  const wanted = new Set([1, pages, page - 1, page, page + 1]);
  const list = [...wanted]
    .filter((n) => n >= 1 && n <= pages)
    .sort((a, b) => a - b);
  const result: (number | string)[] = [];
  list.forEach((n, index) => {
    if (index > 0 && n - list[index - 1] > 1) result.push(`gap-${n}`);
    result.push(n);
  });
  return result;
};

export default function Pagination({
  page,
  pages,
  onChange,
}: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}) {
  if (pages <= 1) return null;

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-xl border border-primary/50 bg-white text-leaf transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className={arrow}
      >
        <LuChevronLeft size={18} />
      </button>

      {buildPages(page, pages).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-ink/60">
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
              item === page
                ? "bg-primary text-ink shadow-sm"
                : "border border-primary/50 bg-white text-leaf hover:bg-mint"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= pages}
        aria-label="Next page"
        className={arrow}
      >
        <LuChevronRight size={18} />
      </button>
    </nav>
  );
}
