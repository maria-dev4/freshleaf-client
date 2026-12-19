import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <img src="/icon.svg" alt="" className="h-20 w-20 opacity-90" />
      <p className="mt-6 text-6xl font-bold text-leaf sm:text-7xl">404</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-ink/80">
        The page you are looking for may have moved or never existed. Let us get
        you back to something fresh.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/shop" className="btn-outline">
          Browse shop
        </Link>
      </div>
    </section>
  );
}
