
export type QuestType = 'MAIN' | 'SIDE' | 'NONE';

export interface Option {
  text: string;
  nextPageId: string;
  isMainQuest?: boolean;
  isSideQuest?: boolean;
  scoreChange?: number; // +1 for correct, -1 for incorrect
}

export interface Page {
  title: string;
  text: string;
  asciiArt: string; // This will hold the pre-generated ASCII art string
  questType: QuestType;
  options: Option[];
}

export interface Esito {
  success: boolean;
  message: string;
}

export interface GameState {
  currentPageId: string;
  score: number;
  completedSideQuests: Set<string>;
  previousPageId: string | null;
  esito: Esito | null;
}
