"use client";

import { useEffect, useState } from "react";
import { getStats } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";

const cards = [
  { key: "totalMedicines", label: "Total Medicines", icon: "💊", color: "bg-emerald-500" },
  { key: "lowStockCount", label: "Low Stock (≤10)", icon: "⚠️", color: "bg-amber-500" },
  { key: "expiringSoonCount", label: "Expiring ≤30d", icon: "⏳", color: "bg-rose-500" },
  { key: "totalSales", label: "Total Sales", icon: "🧾", color: "bg-indigo-500" },
] as const;

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getStats().then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-slate-500 mb-6">Pharmacy overview at a glance</p>

      {error && (
        <div className="mb-6 rounded-lg bg-rose-100 text-rose-700 px-4 py-3">
          Could not load stats: {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.key} className="rounded-xl bg-white shadow-sm p-5">
            <div className={`w-11 h-11 rounded-lg ${c.color} text-white flex items-center justify-center text-xl mb-3`}>
              {c.icon}
            </div>
            <p className="text-3xl font-bold">
              {stats ? (stats as any)[c.key] : "—"}
            </p>
            <p className="text-sm text-slate-500">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white shadow-sm p-6 max-w-md">
        <p className="text-sm text-slate-500 mb-1">Total Revenue</p>
        <p className="text-4xl font-bold text-emerald-600">
          ₹{stats ? Number(stats.totalRevenue).toFixed(2) : "0.00"}
        </p>
      </div>
    </div>
  );
}
