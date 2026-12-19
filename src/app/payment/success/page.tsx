"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LuCircleCheckBig } from "react-icons/lu";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/format";

function SuccessContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { user, loading } = useAuth();
  const { refresh } = useCart();
  const started = useRef(false);
  const [result, setResult] = useState<{
    orders: string[];
    total: number;
  } | null>(null);
  const sessionId = params.get("session_id");

  useEffect(() => {
    if (loading || started.current) return;
    if (!user) {
      router.replace(
        `/login?redirect=${encodeURIComponent(`/payment/success?session_id=${sessionId}`)}`,
      );
      return;
    }
    if (!sessionId) {
      router.replace("/payment/fail");
      return;
    }
    started.current = true;
    api
      .post("/orders/confirm", { sessionId })
      .then((res) => {
        setResult(res.data);
        refresh();
      })
      .catch(() => router.replace("/payment/fail"));
  }, [loading, user, sessionId, router, refresh]);

  if (!result) {
    return (
      <div className="mx-auto max-w-md space-y-4 text-center">
        <div className="skeleton mx-auto h-20 w-20 !rounded-full" />
        <p className="font-semibold text-leaf">Confirming your payment...</p>
        <p className="text-sm text-ink/75">Please do not close this page.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-primary/40 bg-white p-8 text-center">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-ink">
        <LuCircleCheckBig size={40} />
      </span>
      <h1 className="mt-5 text-2xl font-bold">Payment successful</h1>
      <p className="mt-2 text-ink/80">
        Thank you! We received {money(result.total)} and your order is on its
        way to the store.
      </p>
      <div className="mt-4 rounded-2xl bg-cream p-4 text-sm">
        <p className="font-semibold">
          Order number{result.orders.length > 1 ? "s" : ""}
        </p>
        <p className="mt-1 break-words text-ink/80">
          {result.orders.join(", ")}
        </p>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/dashboard/customer/orders" className="btn-primary">
          View my orders
        </Link>
        <Link href="/shop" className="btn-outline">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <section className="page-container flex min-h-[70vh] items-center justify-center py-12">
      <Suspense fallback={<div className="skeleton h-64 w-full max-w-lg" />}>
        <SuccessContent />
      </Suspense>
    </section>
  );
}
