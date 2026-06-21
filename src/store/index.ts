import { create } from 'zustand';
import type { Memory, Category, AppState } from '../types';

interface StoreState extends AppState {
  setOpened: (opened: boolean) => void;
  selectMemory: (memory: Memory | null) => void;
  setCurrentCategory: (category: Category | null) => void;
  toggleMusic: () => void;
  setMusicVolume: (volume: number) => void;
}

export const useStore = create<StoreState>((set) => ({
  isOpened: false,
  selectedMemory: null,
  currentCategory: null,
  isMusicPlaying: false,
  musicVolume: 0.5,

  setOpened: (opened) => set({ isOpened: opened }),
  selectMemory: (memory) => set({ selectedMemory: memory }),
  setCurrentCategory: (category) => set({ currentCategory: category }),
  toggleMusic: () => set((state) => ({ isMusicPlaying: !state.isMusicPlaying })),
  setMusicVolume: (volume) => set({ musicVolume: volume }),
}));
