"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { LuClipboardList, LuStore } from "react-icons/lu";
import api from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { formatDate, money } from "@/lib/format";
import { Order } from "@/lib/types";
import { getErrorMessage } from "@/lib/utils";
import StatusBadge from "@/components/dashboard/StatusBadge";

export default function CustomerOrdersPage() {
  const { data, loading, failed, reload } = useApi<{ orders: Order[] }>(
    "/orders/mine",
  );
  const [busyId, setBusyId] = useState("");

  const cancel = async (order: Order) => {
    if (!window.confirm(`Cancel order ${order.orderNumber}?`)) return;
    setBusyId(order._id);
    try {
      const res = await api.patch(`/orders/${order._id}/cancel`);
      toast.success(res.data.message);
      await reload();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId("");
    }
  };

  const orders = data?.orders ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">My Orders</h1>
      <p className="mt-1 text-ink/80">
        Track your groceries and see your order history.
      </p>

      <div className="mt-6">
        {loading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((item) => (
              <div key={item} className="skeleton h-40" />
            ))}
          </div>
        ) : failed ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load your orders. Please try again in a moment.
          </p>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
            <LuClipboardList size={52} className="text-leaf-light" />
            <p className="mt-4 text-xl font-semibold text-leaf">
              No orders yet
            </p>
            <p className="mt-1 max-w-sm text-sm text-ink/75">
              When you place an order, you can track it here.
            </p>
            <Link href="/shop" className="btn-primary mt-6">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => {
              const canCancel = ["Pending", "Confirmed"].includes(order.status);
              return (
                <li
                  key={order._id}
                  className="rounded-3xl border border-primary/40 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-leaf">{order.orderNumber}</p>
                      <p className="text-sm text-ink/75">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge value={order.paymentStatus} />
                      <StatusBadge value={order.status} />
                    </div>
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-sm text-ink/80">
                    <LuStore size={14} />
                    {order.storeName}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink/80">
                    {order.items
                      .map((item) => `${item.name} x ${item.quantity}`)
                      .join(", ")}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/30 pt-4">
                    <div>
                      <p className="text-xs text-ink/75">
                        Total (
                        {order.paymentMethod === "cod"
                          ? "Cash on Delivery"
                          : "Card"}
                        )
                      </p>
                      <p className="text-xl font-bold text-leaf">
                        {money(order.total)}
                      </p>
                    </div>
                    {canCancel && (
                      <button
                        onClick={() => cancel(order)}
                        disabled={busyId === order._id}
                        className="rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {busyId === order._id
                          ? "Cancelling..."
                          : "Cancel order"}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
