"use client";

import { useState } from "react";
import { LuReceipt } from "react-icons/lu";
import { useApi } from "@/hooks/useApi";
import { formatDate, money } from "@/lib/format";
import { Transaction } from "@/lib/types";
import StatusBadge from "@/components/dashboard/StatusBadge";

export default function AdminTransactionsPage() {
  const [status, setStatus] = useState("");
  const { data, loading, failed } = useApi<{ transactions: Transaction[] }>(
    `/admin/transactions${status ? `?status=${status}` : ""}`,
  );

  const transactions = data?.transactions ?? [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Transactions</h1>
          <p className="mt-1 text-ink/80">
            All payment transactions on the platform.
          </p>
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by payment status"
          className="input-field !w-auto"
        >
          <option value="">All payments</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="skeleton h-64" />
        ) : failed ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load the transactions. Please try again in a moment.
          </p>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
            <LuReceipt size={52} className="text-leaf-light" />
            <p className="mt-4 text-xl font-semibold text-leaf">
              No transactions found
            </p>
            <p className="mt-1 text-sm text-ink/75">
              {status
                ? "Try a different payment status."
                : "Payments will appear here once orders are placed."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-primary/40 bg-white">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="bg-mint text-leaf">
                <tr>
                  <th className="px-4 py-3 font-semibold">Transaction ID</th>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((item) => (
                  <tr key={item._id} className="border-t border-primary/30">
                    <td className="max-w-[12rem] truncate px-4 py-3 font-mono text-xs">
                      {item.transactionId}
                    </td>
                    <td className="px-4 py-3 font-semibold text-leaf">
                      {item.orderNumber}
                    </td>
                    <td className="px-4 py-3">{item.customerName}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-4 py-3 font-bold">
                      {money(item.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={item.status} />
                      <p className="mt-1 text-xs text-ink/75">
                        {item.method === "cod" ? "Cash on Delivery" : "Card"}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
