"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LuCircleX } from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function CancelContent() {
  const params = useSearchParams();
  const { user, loading } = useAuth();
  const started = useRef(false);
  const checkoutId = params.get("checkout");

  useEffect(() => {
    if (loading || !user || started.current) return;
    started.current = true;
    api.post("/orders/cancel-payment", { checkoutId }).catch(() => undefined);
  }, [loading, user, checkoutId]);

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-primary/40 bg-white p-8 text-center">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sun/60 text-ink">
        <LuCircleX size={40} />
      </span>
      <h1 className="mt-5 text-2xl font-bold">Payment cancelled</h1>
      <p className="mt-2 text-ink/80">
        You cancelled the payment, so no money was taken. Your cart is still
        saved.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/dashboard/customer/cart" className="btn-primary">
          Back to cart
        </Link>
        <Link href="/shop" className="btn-outline">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <section className="page-container flex min-h-[70vh] items-center justify-center py-12">
      <Suspense fallback={<div className="skeleton h-64 w-full max-w-lg" />}>
        <CancelContent />
      </Suspense>
    </section>
  );
}
