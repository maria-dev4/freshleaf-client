"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { LuUsers } from "react-icons/lu";
import api from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { formatDate } from "@/lib/format";
import { getErrorMessage } from "@/lib/utils";

type Manager = {
  _id: string;
  name: string;
  email: string;
  storeName: string;
  isActive: boolean;
  createdAt: string;
};

export default function AdminManagersPage() {
  const { data, loading, failed, reload } = useApi<{ managers: Manager[] }>(
    "/admin/managers",
  );
  const [busyId, setBusyId] = useState("");

  const toggle = async (manager: Manager) => {
    const action = manager.isActive ? "deactivate" : "activate";
    if (!window.confirm(`Do you want to ${action} ${manager.name}?`)) return;
    setBusyId(manager._id);
    try {
      const res = await api.patch(`/admin/managers/${manager._id}/status`, {
        isActive: !manager.isActive,
      });
      toast.success(res.data.message);
      await reload();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId("");
    }
  };

  const managers = data?.managers ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Store Managers</h1>
      <p className="mt-1 text-ink/80">
        Activate or deactivate manager accounts.
      </p>

      <div className="mt-6">
        {loading ? (
          <div className="skeleton h-64" />
        ) : failed ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/80">
            We could not load the store managers. Please try again in a moment.
          </p>
        ) : managers.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center">
            <LuUsers size={52} className="text-leaf-light" />
            <p className="mt-4 text-xl font-semibold text-leaf">
              No store managers yet
            </p>
            <p className="mt-1 text-sm text-ink/75">
              Managers who register will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-primary/40 bg-white">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="bg-mint text-leaf">
                <tr>
                  <th className="px-4 py-3 font-semibold">Manager</th>
                  <th className="px-4 py-3 font-semibold">Store</th>
                  <th className="px-4 py-3 font-semibold">Joined</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {managers.map((manager) => (
                  <tr key={manager._id} className="border-t border-primary/30">
                    <td className="px-4 py-3">
                      <p className="font-semibold">{manager.name}</p>
                      <p className="text-xs text-ink/75">{manager.email}</p>
                    </td>
                    <td className="px-4 py-3">{manager.storeName}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {formatDate(manager.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          manager.isActive
                            ? "bg-primary text-ink"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {manager.isActive ? "Active" : "Deactivated"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toggle(manager)}
                        disabled={busyId === manager._id}
                        className={
                          manager.isActive
                            ? "rounded-xl border border-red-300 px-4 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                            : "btn-outline !px-4 !py-1.5 text-xs"
                        }
                      >
                        {manager.isActive ? "Deactivate" : "Activate"}
                      </button>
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
