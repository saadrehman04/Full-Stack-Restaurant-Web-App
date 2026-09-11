"use client";

import { useAuth } from "@/components/AuthProvider";
import { Utensils, TrendingUp, Users, DollarSign } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Overview
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back, {user?.email?.split("@")[0] || "User"}! Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 shadow-sm">
            <option>Today</option>
            <option>Yesterday</option>
            <option>Last 7 days</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Revenue</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">$4,521.00</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="mr-1 h-4 w-4" />
            <span className="font-medium">+12.5%</span>
            <span className="ml-2 text-zinc-500">vs last week</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-500">
              <Utensils className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Orders</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">156</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="mr-1 h-4 w-4" />
            <span className="font-medium">+5.2%</span>
            <span className="ml-2 text-zinc-500">vs last week</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-500">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Customers</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">1,204</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="mr-1 h-4 w-4" />
            <span className="font-medium">+18.1%</span>
            <span className="ml-2 text-zinc-500">vs last week</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-50 mb-4">
            Recent Orders (Placeholder)
          </h3>
          <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Real-time orders feed will appear here
            </p>
          </div>
        </div>
        
        <div className="col-span-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-50 mb-4">
            Table Status (Placeholder)
          </h3>
          <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Live table map will appear here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
