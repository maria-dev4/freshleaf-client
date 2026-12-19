"use client";

import { useAuth } from "@/context/AuthContext";

export default function AdminOverview() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Welcome, {user?.name.split(" ")[0]}!
      </h1>
      <p className="mt-1 text-ink/80">Platform administration</p>
      <div className="mt-6 rounded-3xl bg-white p-8 text-center text-ink/80">
        Platform statistics, store managers and transactions will appear here
        soon.
      </div>
    </div>
  );
}
