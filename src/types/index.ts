export interface Memory {
  id: string;
  title: string;
  description: string;
  image: string;
  category: Category;
  date?: string;
  location?: string;
}

export type Category = 
  | 'childhood'
  | 'family'
  | 'travel'
  | 'warm'
  | 'world'
  | 'dog';

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  color: string;
  gradient: string;
}

export interface BubblePosition {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export interface SoundState {
  isPlaying: boolean;
  volume: number;
  currentTime: number;
}

export interface AppState {
  isOpened: boolean;
  selectedMemory: Memory | null;
  currentCategory: Category | null;
  isMusicPlaying: boolean;
  musicVolume: number;
}
