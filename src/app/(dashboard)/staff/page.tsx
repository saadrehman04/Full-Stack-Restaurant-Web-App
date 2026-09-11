"use client";

import { UserPlus, Mail, Shield, Clock } from "lucide-react";

const MOCK_STAFF = [
  { id: "S-01", name: "Alice Johnson", role: "Admin", email: "alice@resto.com", status: "active", lastActive: "Just now" },
  { id: "S-02", name: "Bob Smith", role: "Chef", email: "bob@resto.com", status: "active", lastActive: "5m ago" },
  { id: "S-03", name: "Charlie Davis", role: "Waiter", email: "charlie@resto.com", status: "offline", lastActive: "2h ago" },
  { id: "S-04", name: "Diana Prince", role: "Cashier", email: "diana@resto.com", status: "active", lastActive: "12m ago" },
];

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Staff Management
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage your team, roles, and access permissions.
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600 transition-colors shadow-sm">
          <UserPlus className="h-4 w-4" />
          Add Staff
        </button>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-500 dark:text-zinc-400">Name</th>
                <th className="px-6 py-4 font-medium text-zinc-500 dark:text-zinc-400">Role</th>
                <th className="px-6 py-4 font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                <th className="px-6 py-4 font-medium text-zinc-500 dark:text-zinc-400">Last Active</th>
                <th className="px-6 py-4 text-right font-medium text-zinc-500 dark:text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {MOCK_STAFF.map((staff) => (
                <tr key={staff.id} className="transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500 font-bold">
                        {staff.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-zinc-900 dark:text-zinc-50">{staff.name}</div>
                        <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          <Mail className="h-3 w-3" />
                          {staff.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                      <Shield className="h-4 w-4 text-zinc-400" />
                      {staff.role}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium border ${
                      staff.status === "active" 
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50" 
                        : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700"
                    }`}>
                      <div className={`h-1.5 w-1.5 rounded-full ${staff.status === "active" ? "bg-emerald-500" : "bg-zinc-400"}`}></div>
                      <span className="capitalize">{staff.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-zinc-400" />
                      {staff.lastActive}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-sm font-medium text-orange-600 hover:text-orange-700 dark:text-orange-500 dark:hover:text-orange-400">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
