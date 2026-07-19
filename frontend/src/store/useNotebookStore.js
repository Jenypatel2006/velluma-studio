import { create } from 'zustand';

export const useNotebookStore = create((set, get) => ({
  notebooks: [
    { id: 'nb-1', title: '2026 Executive Strategic Planner', subtitle: 'Q3 Objectives & OKRs', category: 'planner', color: '#7c2d12', shelf: 'shelf-1', locked: false, isFavorite: true },
    { id: 'nb-2', title: 'The Silent Horizon — Sci-Fi Novel', subtitle: 'Worldbuilding & Drafts', category: 'novel', color: '#6366f1', shelf: 'shelf-2', locked: true, isFavorite: true },
    { id: 'nb-3', title: 'Quantum Computing Notes', subtitle: 'Stanford Lecture Summaries', category: 'study-notes', color: '#1d4ed8', shelf: 'shelf-2', locked: false, isFavorite: false },
    { id: 'nb-4', title: 'Daily Gratitude Log', subtitle: 'Morning & Evening Affirmations', category: 'journal', color: '#ec4899', shelf: 'shelf-1', locked: false, isFavorite: true }
  ],
  activeNotebookId: null,
  activePageNumber: 1,

  setActiveNotebook: (id) => set({ activeNotebookId: id }),
  createNotebook: (newNb) => set((state) => ({
    notebooks: [...state.notebooks, { ...newNb, id: `nb-${Date.now()}` }]
  })),
  deleteNotebook: (id) => set((state) => ({
    notebooks: state.notebooks.filter(n => n.id !== id)
  }))
}));
