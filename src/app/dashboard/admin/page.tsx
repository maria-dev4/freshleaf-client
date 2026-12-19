"use client";

import {
  LuClipboardList,
  LuClock,
  LuPackage,
  LuStore,
  LuTruck,
  LuUserRound,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import { useApi } from "@/hooks/useApi";
import { money } from "@/lib/format";
import { ChartPoint, TrendPoint } from "@/lib/types";
import StatCard, { StatsSkeleton } from "@/components/dashboard/StatCard";
import {
  ChartCard,
  StatusBarChart,
  TrendLineChart,
} from "@/components/dashboard/Charts";

type Stats = {
  customers: number;
  managers: number;
  stores: number;
  products: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  revenue: number;
  statusChart: ChartPoint[];
  revenueChart: TrendPoint[];
};

export default function AdminOverview() {
  const { data, loading, failed } = useApi<Stats>("/stats/admin");

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Admin Overview</h1>
      <p className="mt-1 text-ink/80">
        Everything happening on FreshLeaf at a glance.
      </p>

      <div className="mt-6">
        {loading ? (
          <StatsSkeleton />
        ) : failed || !data ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load the statistics right now.
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total customers"
                value={data.customers}
                icon={LuUsers}
              />
              <StatCard
                label="Total store managers"
                value={data.managers}
                icon={LuUserRound}
              />
              <StatCard
                label="Total stores"
                value={data.stores}
                icon={LuStore}
              />
              <StatCard
                label="Total products"
                value={data.products}
                icon={LuPackage}
              />
              <StatCard
                label="Total orders"
                value={data.totalOrders}
                icon={LuClipboardList}
              />
              <StatCard
                label="Pending orders"
                value={data.pendingOrders}
                icon={LuClock}
              />
              <StatCard
                label="Delivered orders"
                value={data.deliveredOrders}
                icon={LuTruck}
              />
              <StatCard
                label="Total revenue"
                value={money(data.revenue)}
                icon={LuWallet}
              />
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-2">
              <ChartCard title="Orders by status">
                <StatusBarChart data={data.statusChart} />
              </ChartCard>
              <ChartCard title="Paid revenue in the last 7 days (৳)">
                <TrendLineChart data={data.revenueChart} />
              </ChartCard>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
