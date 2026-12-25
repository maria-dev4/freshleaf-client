"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  LuArrowLeft,
  LuBanknote,
  LuCreditCard,
  LuLock,
  LuShoppingBasket,
} from "react-icons/lu";
import api from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/format";
import { getErrorMessage } from "@/lib/utils";

type Preview = {
  groups: {
    storeName: string;
    itemCount: number;
    subtotal: number;
    discount: number;
    deliveryCharge: number;
    total: number;
  }[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
};

type Errors = { name?: string; phone?: string; address?: string };

const phonePattern = /^(?:\+?88)?01[3-9]\d{8}$/;

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, loading: cartLoading, refresh } = useCart();
  const router = useRouter();
  const { data: preview, loading } = useApi<Preview>("/orders/preview");
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    phone: "",
    address: "",
  });
  const [method, setMethod] = useState<"cod" | "stripe">("cod");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setSubmitting(false);
        api.post("/orders/cancel-payment", {}).catch(() => undefined);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const update = (field: keyof Errors, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submitAddress = (event: FormEvent) => {
    event.preventDefault();
    const found: Errors = {};
    if (form.name.trim().length < 2) found.name = "Enter the receiver name";
    if (!phonePattern.test(form.phone.trim()))
      found.phone = "Enter a valid Bangladeshi mobile number";
    if (form.address.trim().length < 10)
      found.address = "Please enter a full delivery address";
    setErrors(found);
    if (Object.keys(found).length === 0) setStep(2);
  };

  const placeOrder = async () => {
    setSubmitting(true);
    try {
      const res = await api.post("/orders/checkout", {
        delivery: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
        },
        paymentMethod: method,
      });
      if (res.data.url) {
        window.location.href = res.data.url;
        return;
      }
      await refresh();
      toast.success("Order placed successfully");
      router.push("/dashboard/customer/orders");
    } catch (error) {
      toast.error(getErrorMessage(error));
      setSubmitting(false);
    }
  };

  if (loading || cartLoading) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="skeleton h-96" />
        <div className="skeleton h-72" />
      </div>
    );
  }

  if (items.length === 0 || !preview || preview.groups.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
        <LuShoppingBasket size={52} className="text-leaf-light" />
        <p className="mt-4 text-xl font-semibold text-leaf">
          Nothing to checkout
        </p>
        <p className="mt-1 max-w-sm text-sm text-ink/75">
          Add some groceries to your cart first.
        </p>
        <Link href="/shop" className="btn-primary mt-6">
          Start shopping
        </Link>
      </div>
    );
  }

  const stepPill = (number: number, label: string) => (
    <span
      className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
        step === number ? "bg-primary text-ink" : "bg-white text-ink/70"
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream text-xs">
        {number}
      </span>
      {label}
    </span>
  );

  const methodCard = (
    value: "cod" | "stripe",
    title: string,
    text: string,
    icon: React.ReactNode,
  ) => (
    <label
      className={`flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition ${
        method === value
          ? "border-leaf-light bg-mint"
          : "border-primary/40 bg-white hover:bg-mint/60"
      }`}
    >
      <input
        type="radio"
        name="method"
        checked={method === value}
        onChange={() => setMethod(value)}
        className="mt-1 h-4 w-4 accent-[#567544]"
      />
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-leaf">
        {icon}
      </span>
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-ink/75">{text}</span>
      </span>
    </label>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {stepPill(1, "Delivery address")}
        {stepPill(2, "Payment")}
      </div>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="rounded-3xl border border-primary/40 bg-white p-6">
          {step === 1 ? (
            <form onSubmit={submitAddress} noValidate className="space-y-5">
              <h2 className="text-lg font-semibold">
                Where should we deliver?
              </h2>
              <div>
                <label
                  htmlFor="c-name"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Customer name
                </label>
                <input
                  id="c-name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="input-field"
                  placeholder="Receiver name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-phone"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Contact number
                </label>
                <input
                  id="c-phone"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="input-field"
                  placeholder="01XXXXXXXXX"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-address"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Delivery address
                </label>
                <textarea
                  id="c-address"
                  rows={4}
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  className="input-field"
                  placeholder="House, road, area, city"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                )}
              </div>
              <button type="submit" className="btn-primary w-full py-3">
                Continue to payment
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold">Choose how to pay</h2>
              <div className="rounded-2xl bg-cream p-4 text-sm">
                <p className="font-semibold">{form.name}</p>
                <p className="text-ink/80">{form.phone}</p>
                <p className="text-ink/80">{form.address}</p>
                <button
                  onClick={() => setStep(1)}
                  disabled={submitting}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:underline"
                >
                  <LuArrowLeft size={14} />
                  Edit address
                </button>
              </div>

              <div className="space-y-3">
                {methodCard(
                  "cod",
                  "Cash on Delivery",
                  "Pay in cash when your groceries arrive.",
                  <LuBanknote size={20} />,
                )}
                {methodCard(
                  "stripe",
                  "Card payment (Stripe)",
                  "Pay securely online with your debit or credit card.",
                  <LuCreditCard size={20} />,
                )}
              </div>

              <button
                onClick={placeOrder}
                disabled={submitting}
                className="btn-primary w-full py-3.5 text-base"
              >
                {submitting
                  ? method === "stripe"
                    ? "Redirecting to secure payment..."
                    : "Placing your order..."
                  : method === "stripe"
                    ? `Pay ${money(preview.total)} with card`
                    : `Place order (${money(preview.total)})`}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-ink/75">
                <LuLock size={13} />
                Your payment details never touch our server.
              </p>
            </div>
          )}
        </div>

        <aside className="rounded-3xl border border-primary/40 bg-white p-6 xl:sticky xl:top-24">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul className="mt-4 max-h-48 space-y-3 overflow-y-auto pr-1">
            {items.map(({ product, quantity }) => (
              <li key={product._id} className="flex items-center gap-3 text-sm">
                <img
                  src={product.image}
                  alt=""
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <span className="min-w-0 flex-1 truncate">
                  {product.name}{" "}
                  <span className="text-ink/70">x {quantity}</span>
                </span>
                <span className="font-semibold">
                  {money(product.finalPrice * quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-primary/30 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink/80">Subtotal</dt>
              <dd>{money(preview.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/80">Discount</dt>
              <dd className="text-leaf-light">-{money(preview.discount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/80">Delivery charge</dt>
              <dd>
                {preview.deliveryCharge === 0
                  ? "Free"
                  : money(preview.deliveryCharge)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-primary/30 pt-3 text-base">
              <dt className="font-semibold">Payable</dt>
              <dd className="text-xl font-bold text-leaf">
                {money(preview.total)}
              </dd>
            </div>
          </dl>

          {preview.groups.length > 1 && (
            <p className="mt-4 rounded-xl bg-cream p-3 text-xs text-ink/80">
              Your items come from {preview.groups.length} stores, so they are
              delivered as separate orders, each with its own delivery charge.
            </p>
          )}
          <p className="mt-3 text-xs text-ink/75">
            Delivery is free for a store order of ৳1500 or more.
          </p>
        </aside>
      </div>
    </div>
  );
}
