"use client";

import { useAuth } from "@/components/AuthProvider";
import { auth } from "@/lib/firebase/config";
import { signOut } from "firebase/auth";
import { Bell, LogOut, Menu, User } from "lucide-react";
import { useStore } from "@/store/useStore";

import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const { user } = useAuth();
  const toggleSidebar = useStore((state) => state.toggleSidebar);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-4 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden lg:block font-medium text-zinc-900 dark:text-zinc-100">
          Dashboard
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <ThemeToggle />
        <button className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
          <Bell className="h-5 w-5" />
        </button>
        
        <div className="flex items-center gap-3 border-l border-zinc-200 dark:border-zinc-800 pl-4 ml-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-medium text-zinc-700 dark:text-zinc-300">
              {user?.email?.split("@")[0] || "User"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="ml-1 rounded-md p-2 text-zinc-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
            title="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
