export type SectionId =
  | 'invitation'
  | 'ascii-portrait'
  | 'how-it-all-began'
  | 'something-we-keep'
  | 'memory-archive'
  | 'word-search'
  | 'couple-quiz'
  | 'reason-why'
  | 'the-question'
  | 'the-beginning';

export interface ChapterMeta {
  id: SectionId;
  number: string;
  title: string;
  subtitle: string;
  phase: number;
  surface: 'paper' | 'darkroom';
}

export interface TimelineMilestone {
  id: string;
  number: string;
  /** Real verified date if known, otherwise omitted so no dates are ever invented */
  date?: string;
  /** Editorial temporal kicker (e.g. "May 27, 2026" or "Along the Way") */
  kicker: string;
  title: string;
  location?: string;
  narrative: string[];
  annotation: string;
  /** Small editorial tags (e.g. Wingstop, Richeese, Matcha) */
  tags?: string[];
  /** Highlights visually important milestones such as First Hello in Person */
  featured?: boolean;
  /** Subtle editorial bridge to the next chapter */
  nextChapterCue?: string;
  mediaId?: string;
}

export interface StoryStatistic {
  value: string;
  label: string;
}

export type ArchiveCategory = 'all' | 'keepsakes' | 'edition' | 'videos';

export interface MediaItem {
  id: string;
  frameCode: string;
  type: 'image' | 'video';
  category: Exclude<ArchiveCategory, 'all'>;
  src?: string;
  poster?: string;
  /** Factual date only when verified; omitted otherwise */
  date?: string;
  title: string;
  caption: string;
  aspectRatio: '4/3' | '3/4' | '1/1' | '16/9';
  layoutHint?: 'feature' | 'portrait' | 'wide';
  status: 'ready' | 'pending';
}

export interface WordSearchWord {
  word: string;
  start: [row: number, col: number];
  end: [row: number, col: number];
}

export interface QuizQuestion {
  id: number;
  prompt: string;
}

export type PersonChoice = 'salva' | 'putra';
export type BinaryAnswer = 'yes' | 'no' | null;

export interface ClimaxQuestion {
  id: number;
  text: string;
  isFinal?: boolean;
}
