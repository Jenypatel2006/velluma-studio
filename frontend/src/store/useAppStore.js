import { create } from 'zustand';

export const useAppStore = create((set) => ({
  activeView: 'dashboard',
  activeTheme: 'sakura',
  isSidebarOpen: true,
  activeModal: null,
  
  setActiveView: (view) => set({ activeView: view }),
  setTheme: (theme) => {
    localStorage.setItem('velluma-theme', theme);
    set({ activeTheme: theme });
  },
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  openModal: (modalName) => set({ activeModal: modalName }),
  closeModal: () => set({ activeModal: null })
}));
