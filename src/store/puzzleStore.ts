import { create } from 'zustand';

interface PuzzleStore {
  expandedIndex: number | null;
  setExpandedIndex: (index: number | null) => void;
}

export const usePuzzleStore = create<PuzzleStore>((set) => ({
  expandedIndex: null,
  setExpandedIndex: (index) => set({ expandedIndex: index }),
})); 