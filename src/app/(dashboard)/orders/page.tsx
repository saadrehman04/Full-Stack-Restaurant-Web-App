"use client";

import { useState } from "react";
import { Clock, CheckCircle2, ChefHat, Check } from "lucide-react";

// Mock Data representing real-time orders
const MOCK_ORDERS = [
  { id: "ORD-001", table: "T-04", status: "pending", items: 3, total: 35.97, time: "10:42 AM" },
  { id: "ORD-002", table: "T-12", status: "preparing", items: 5, total: 64.50, time: "10:35 AM" },
  { id: "ORD-003", table: "T-01", status: "preparing", items: 2, total: 24.98, time: "10:30 AM" },
  { id: "ORD-004", table: "T-08", status: "served", items: 4, total: 52.00, time: "10:15 AM" },
];

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-500 border-amber-200 dark:border-amber-800";
      case "preparing": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-500 border-blue-200 dark:border-blue-800";
      case "served": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500 border-emerald-200 dark:border-emerald-800";
      default: return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "preparing": return <ChefHat className="h-4 w-4" />;
      case "served": return <CheckCircle2 className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Live Orders
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage and track active orders in real-time.
          </p>
        </div>
        
        <div className="flex space-x-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 p-1">
          {["all", "pending", "preparing", "served"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-all ${
                activeTab === tab 
                  ? "bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 shadow-sm" 
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 flex-1 items-start">
        {MOCK_ORDERS.filter(o => activeTab === "all" || o.status === activeTab).map((order) => (
          <div key={order.id} className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 p-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  {order.id}
                </span>
                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                  {order.table}
                </span>
              </div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {order.time}
              </span>
            </div>
            
            <div className="p-4 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="capitalize">{order.status}</span>
                </div>
                <span className="font-bold text-orange-600 dark:text-orange-500">
                  ${order.total.toFixed(2)}
                </span>
              </div>
              
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                <p>{order.items} items</p>
                {/* Mock items list */}
                <ul className="mt-2 space-y-1 list-disc list-inside opacity-70">
                  <li>2x Margherita Pizza</li>
                  <li>1x Truffle Fries</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-b-xl border-t border-zinc-100 dark:border-zinc-800">
              {order.status === "pending" && (
                <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600 transition-colors">
                  <ChefHat className="h-4 w-4" />
                  Start Preparing
                </button>
              )}
              {order.status === "preparing" && (
                <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
                  <CheckCircle2 className="h-4 w-4" />
                  Mark as Served
                </button>
              )}
              {order.status === "served" && (
                <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <Check className="h-4 w-4" />
                  Complete Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
