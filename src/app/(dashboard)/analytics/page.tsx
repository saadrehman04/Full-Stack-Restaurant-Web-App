"use client";

import { TrendingUp, DollarSign, Users, ShoppingBag, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Analytics & Reports
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Detailed insights into your restaurant's performance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 shadow-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
          <button className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-2">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Revenue</p>
            <DollarSign className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">$45,231.89</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpRight className="mr-0.5 h-3 w-3" />
              +20.1%
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Compared to last period</p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-2">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Orders</p>
            <ShoppingBag className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">1,205</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpRight className="mr-0.5 h-3 w-3" />
              +15.2%
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Compared to last period</p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-2">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Average Order Value</p>
            <TrendingUp className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">$37.53</h3>
            <span className="flex items-center text-xs font-medium text-red-600 dark:text-red-400">
              <ArrowDownRight className="mr-0.5 h-3 w-3" />
              -2.4%
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Compared to last period</p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-2">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Customers</p>
            <Users className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">8,549</h3>
            <span className="flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpRight className="mr-0.5 h-3 w-3" />
              +10.5%
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Compared to last period</p>
        </div>
      </div>

      {/* Charts Section Placeholder */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-50 mb-1">Revenue Overview</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Monthly revenue performance</p>
          
          <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50 min-h-[300px]">
            <div className="text-center text-zinc-500 dark:text-zinc-400">
              <LineChartIcon className="mx-auto h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">Interactive Line Chart Component</p>
              <p className="text-xs opacity-70">Requires Recharts or similar library</p>
            </div>
          </div>
        </div>
        
        <div className="col-span-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-50 mb-1">Popular Items</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Top selling menu items</p>
          
          <div className="space-y-6">
            {[
              { name: "Margherita Pizza", sales: 456, revenue: "$6,835.44", progress: 85 },
              { name: "Truffle Fries", sales: 384, revenue: "$3,452.16", progress: 70 },
              { name: "Caesar Salad", sales: 290, revenue: "$3,477.10", progress: 55 },
              { name: "Tiramisu", sales: 185, revenue: "$1,848.15", progress: 35 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium text-zinc-900 dark:text-zinc-50">{item.name}</span>
                  <span className="text-zinc-500 dark:text-zinc-400">{item.sales} sales ({item.revenue})</span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 rounded-full" 
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LineChartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}
