"use client";

import { useState } from "react";
import { Plus, Search, MoreVertical, Edit2, Trash2 } from "lucide-react";

// Mock Data
const MOCK_MENU = [
  { id: 1, name: "Margherita Pizza", category: "Mains", price: 14.99, available: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80" },
  { id: 2, name: "Truffle Fries", category: "Sides", price: 8.99, available: true, image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&q=80" },
  { id: 3, name: "Caesar Salad", category: "Starters", price: 11.99, available: false, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80" },
  { id: 4, name: "Tiramisu", category: "Desserts", price: 9.99, available: true, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500&q=80" },
];

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Menu Management
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage your food items, categories, and availability.
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600 transition-colors shadow-sm">
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white dark:bg-zinc-950 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent py-2 pl-10 pr-4 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            <option>All</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Sides</option>
            <option>Desserts</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MOCK_MENU.map((item) => (
          <div key={item.id} className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm transition-all hover:shadow-md">
            <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute right-2 top-2">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium backdrop-blur-md ${
                  item.available 
                    ? "bg-emerald-100/90 text-emerald-800 dark:bg-emerald-900/90 dark:text-emerald-300" 
                    : "bg-red-100/90 text-red-800 dark:bg-red-900/90 dark:text-red-300"
                }`}>
                  {item.available ? "Available" : "Sold Out"}
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{item.name}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.category}</p>
                </div>
                <p className="font-bold text-orange-600 dark:text-orange-500">${item.price.toFixed(2)}</p>
              </div>
              
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <label className="flex items-center cursor-pointer">
                  <div className="relative">
                    <input type="checkbox" className="sr-only" checked={item.available} readOnly />
                    <div className={`block h-5 w-9 rounded-full transition-colors ${item.available ? "bg-orange-500" : "bg-zinc-300 dark:bg-zinc-700"}`}></div>
                    <div className={`absolute left-1 top-1 h-3 w-3 rounded-full bg-white transition-transform ${item.available ? "translate-x-4" : ""}`}></div>
                  </div>
                  <span className="ml-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {item.available ? "On Menu" : "Hidden"}
                  </span>
                </label>
                
                <div className="flex gap-2">
                  <button className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 transition-colors">
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
