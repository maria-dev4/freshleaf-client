"use client";

import { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartPoint, TrendPoint } from "@/lib/types";

const COLORS = [
  "#ffd978",
  "#a8c58a",
  "#7c9a66",
  "#ffb77a",
  "#405b35",
  "#e57373",
];

export function ChartCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-primary/40 bg-white p-5">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      <div className="h-64 w-full">{children}</div>
    </div>
  );
}

export function StatusBarChart({ data }: { data: ChartPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#e5f2d8"
          horizontal={false}
        />
        <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
        <YAxis
          type="category"
          dataKey="name"
          width={120}
          tick={{ fontSize: 12 }}
        />
        <Tooltip cursor={{ fill: "#e5f2d8" }} />
        <Bar dataKey="value" radius={[0, 8, 8, 0]}>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TrendLineChart({ data }: { data: TrendPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ left: 0, right: 16, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5f2d8" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12 }} width={48} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#405b35"
          strokeWidth={3}
          dot={{ r: 4, fill: "#ffb77a", stroke: "#405b35" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
