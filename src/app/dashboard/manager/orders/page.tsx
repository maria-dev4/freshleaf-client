"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { LuClipboardList } from "react-icons/lu";
import api from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { formatDate, money, ORDER_STATUSES } from "@/lib/format";
import { Order } from "@/lib/types";
import { getErrorMessage } from "@/lib/utils";
import StatusBadge from "@/components/dashboard/StatusBadge";

export default function ManagerOrdersPage() {
  const { data, loading, failed, reload } = useApi<{ orders: Order[] }>(
    "/orders/manager",
  );
  const [busyId, setBusyId] = useState("");

  const changeStatus = async (order: Order, status: string) => {
    if (status === order.status) return;
    if (
      status === "Cancelled" &&
      !window.confirm(`Cancel order ${order.orderNumber}?`)
    )
      return;
    setBusyId(order._id);
    try {
      const res = await api.patch(`/orders/manager/${order._id}/status`, {
        status,
      });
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
      <h1 className="text-2xl font-bold sm:text-3xl">Manage Orders</h1>
      <p className="mt-1 text-ink/80">
        Incoming orders from your store customers.
      </p>

      <div className="mt-6">
        {loading ? (
          <div className="skeleton h-72" />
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
            <p className="mt-1 text-sm text-ink/75">
              New orders will appear here as customers buy.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-primary/40 bg-white">
            <table className="w-full min-w-[56rem] text-left text-sm">
              <thead className="bg-mint text-leaf">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Payment</th>
                  <th className="px-4 py-3 font-semibold">Order status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const closed = ["Delivered", "Cancelled"].includes(
                    order.status,
                  );
                  return (
                    <tr
                      key={order._id}
                      className="border-t border-primary/30 align-top"
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-leaf">
                          {order.orderNumber}
                        </p>
                        <p className="max-w-[14rem] text-xs text-ink/75">
                          {order.items
                            .map((item) => `${item.name} x ${item.quantity}`)
                            .join(", ")}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold">{order.delivery.name}</p>
                        <p className="text-xs text-ink/75">
                          {order.delivery.phone}
                        </p>
                        <p className="max-w-[14rem] text-xs text-ink/75">
                          {order.delivery.address}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-4 py-3 font-bold text-leaf">
                        {money(order.total)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge value={order.paymentStatus} />
                        <p className="mt-1 text-xs text-ink/75">
                          {order.paymentMethod === "cod"
                            ? "Cash on Delivery"
                            : "Card"}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        {closed ? (
                          <StatusBadge value={order.status} />
                        ) : (
                          <select
                            value={order.status}
                            disabled={busyId === order._id}
                            onChange={(e) =>
                              changeStatus(order, e.target.value)
                            }
                            aria-label={`Status of ${order.orderNumber}`}
                            className="input-field !w-auto !py-2 text-sm"
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
