"use client";

import { Users, Clock } from "lucide-react";

const MOCK_TABLES = [
  { id: "T-01", status: "occupied", capacity: 4, guests: 3, timeSeated: "45m" },
  { id: "T-02", status: "available", capacity: 2, guests: 0, timeSeated: null },
  { id: "T-03", status: "reserved", capacity: 4, guests: 0, timeSeated: null },
  { id: "T-04", status: "occupied", capacity: 6, guests: 6, timeSeated: "1h 15m" },
  { id: "T-05", status: "cleaning", capacity: 2, guests: 0, timeSeated: null },
  { id: "T-06", status: "available", capacity: 4, guests: 0, timeSeated: null },
  { id: "T-07", status: "available", capacity: 8, guests: 0, timeSeated: null },
  { id: "T-08", status: "occupied", capacity: 4, guests: 2, timeSeated: "10m" },
];

export default function TablesPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500 border-emerald-200 dark:border-emerald-800";
      case "occupied": return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-500 border-orange-200 dark:border-orange-800";
      case "reserved": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-500 border-blue-200 dark:border-blue-800";
      case "cleaning": return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700";
      default: return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700";
    }
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case "available": return "bg-emerald-500";
      case "occupied": return "bg-orange-500";
      case "reserved": return "bg-blue-500";
      case "cleaning": return "bg-zinc-400";
      default: return "bg-zinc-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Table Management
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage restaurant layout, bookings, and live table status.
          </p>
        </div>
        
        <div className="flex items-center gap-4 text-sm font-medium">
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <div className="h-2 w-2 rounded-full bg-emerald-500"></div> Available
          </div>
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <div className="h-2 w-2 rounded-full bg-orange-500"></div> Occupied
          </div>
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div> Reserved
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {MOCK_TABLES.map((table) => (
          <div 
            key={table.id} 
            className="group relative flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm transition-all hover:shadow-md cursor-pointer hover:border-orange-500/50 dark:hover:border-orange-500/50"
          >
            <div className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full animate-pulse shadow-[0_0_8px_rgba(0,0,0,0.1)]" style={{ backgroundColor: "var(--tw-gradient-from, transparent)" }}>
              <div className={`h-full w-full rounded-full ${getStatusIndicator(table.status)}`}></div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-3xl font-bold font-mono tracking-tighter text-zinc-900 dark:text-zinc-50">
                  {table.id}
                </h3>
                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold capitalize border ${getStatusColor(table.status)}`}>
                  {table.status}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>Capacity: {table.capacity}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              {table.status === "occupied" ? (
                <>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-orange-600 dark:text-orange-500">
                    <Users className="h-4 w-4" />
                    <span>{table.guests} seated</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-500">
                    <Clock className="h-4 w-4" />
                    <span>{table.timeSeated}</span>
                  </div>
                </>
              ) : (
                <div className="text-sm text-zinc-400 dark:text-zinc-500 italic">
                  {table.status === "reserved" ? "Arriving in 30m" : "Ready for guests"}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
