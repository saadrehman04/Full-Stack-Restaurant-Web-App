import { create } from 'zustand';

interface AppState {
  userRole: 'admin' | 'staff' | null;
  setUserRole: (role: 'admin' | 'staff' | null) => void;
  // We can add more state properties here as needed, like sidebar toggle, active theme, etc.
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>((set) => ({
  userRole: null,
  setUserRole: (role) => set({ userRole: role }),
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));
