"use client";

import {
  LuCheck,
  LuClipboardList,
  LuClock,
  LuPackage,
  LuPackageCheck,
  LuPackageMinus,
  LuPackageX,
  LuTrendingUp,
} from "react-icons/lu";
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/context/AuthContext";
import { money } from "@/lib/format";
import { ChartPoint, TrendPoint } from "@/lib/types";
import StatCard, { StatsSkeleton } from "@/components/dashboard/StatCard";
import {
  ChartCard,
  StatusBarChart,
  TrendLineChart,
} from "@/components/dashboard/Charts";

type Stats = {
  totalProducts: number;
  availableProducts: number;
  lowStock: number;
  outOfStock: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalSales: number;
  statusChart: ChartPoint[];
  salesChart: TrendPoint[];
};

export default function ManagerOverview() {
  const { user } = useAuth();
  const { data, loading, failed } = useApi<Stats>("/stats/manager");

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Welcome, {user?.name.split(" ")[0]}!
      </h1>
      <p className="mt-1 text-ink/80">Overview of {user?.storeName}</p>

      <div className="mt-6">
        {loading ? (
          <StatsSkeleton />
        ) : failed || !data ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load your statistics right now.
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total products"
                value={data.totalProducts}
                icon={LuPackage}
              />
              <StatCard
                label="Available products"
                value={data.availableProducts}
                icon={LuPackageCheck}
              />
              <StatCard
                label="Low stock products"
                value={data.lowStock}
                icon={LuPackageMinus}
              />
              <StatCard
                label="Out of stock products"
                value={data.outOfStock}
                icon={LuPackageX}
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
                label="Completed orders"
                value={data.completedOrders}
                icon={LuCheck}
              />
              <StatCard
                label="Total sales"
                value={money(data.totalSales)}
                icon={LuTrendingUp}
              />
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-2">
              <ChartCard title="Orders by status">
                <StatusBarChart data={data.statusChart} />
              </ChartCard>
              <ChartCard title="Sales in the last 7 days (৳)">
                <TrendLineChart data={data.salesChart} />
              </ChartCard>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
