"use client";

import Link from "next/link";
import { LuBan, LuCheck, LuClipboardList, LuClock } from "react-icons/lu";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/context/AuthContext";
import { formatDate, money } from "@/lib/format";
import { ChartPoint, Order } from "@/lib/types";
import StatCard, { StatsSkeleton } from "@/components/dashboard/StatCard";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { ChartCard, StatusBarChart } from "@/components/dashboard/Charts";

type Stats = {
  total: number;
  pending: number;
  completed: number;
  cancelled: number;
  statusChart: ChartPoint[];
  recent: Order[];
};

export default function CustomerOverview() {
  const { user } = useAuth();
  const { data, loading, failed } = useApi<Stats>("/stats/customer");

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Welcome, {user?.name.split(" ")[0]}!
      </h1>
      <p className="mt-1 text-ink/80">
        Here is a quick look at your FreshLeaf orders.
      </p>

      <div className="mt-6">
        {loading ? (
          <StatsSkeleton count={4} />
        ) : failed || !data ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load your statistics right now.
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total orders"
                value={data.total}
                icon={LuClipboardList}
              />
              <StatCard
                label="Pending orders"
                value={data.pending}
                icon={LuClock}
              />
              <StatCard
                label="Completed orders"
                value={data.completed}
                icon={LuCheck}
              />
              <StatCard
                label="Cancelled orders"
                value={data.cancelled}
                icon={LuBan}
              />
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-2">
              <ChartCard title="Orders by status">
                <StatusBarChart data={data.statusChart} />
              </ChartCard>

              <div className="rounded-3xl border border-primary/40 bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-base font-semibold">Recent orders</h2>
                  <Link
                    href="/dashboard/customer/orders"
                    className="text-sm font-semibold text-leaf hover:underline"
                  >
                    View all
                  </Link>
                </div>
                {data.recent.length === 0 ? (
                  <div className="py-10 text-center text-sm text-ink/75">
                    <p>You have not placed any orders yet.</p>
                    <Link href="/shop" className="btn-primary mt-4">
                      Start shopping
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {data.recent.map((order) => (
                      <li
                        key={order._id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-cream p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {order.orderNumber}
                          </p>
                          <p className="truncate text-xs text-ink/75">
                            {order.storeName} · {formatDate(order.createdAt)}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1">
                          <span className="text-sm font-bold text-leaf">
                            {money(order.total)}
                          </span>
                          <StatusBadge value={order.status} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
