// ─── Data Models ─────────────────────────────────────────────────────────────

export interface Word {
  id: number;
  english: string;
  odia: string;
  category: string;
}

export interface Sentence {
  id: number;
  english: string;
  odia: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// ─── Progress ─────────────────────────────────────────────────────────────────

export interface QuizScore {
  score: number;
  total: number;
  date: string;
}

export interface Progress {
  wordsLearned: number[];
  sentencesLearned: number[];
  quizScores: QuizScore[];
  totalQuizzes: number;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthResult {
  success: boolean;
  message?: string;
  user?: User;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  LearnSentences: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  LearnWords: undefined;
  Quiz: undefined;
  Progress: undefined;
  Profile: undefined;
};

// ─── Context ──────────────────────────────────────────────────────────────────

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => Promise<void>;
}

// ─── Components ───────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'outline' | 'danger';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: object;
}

export interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────

export interface QuizQuestion {
  word: Word;
  options: Word[];
}

export interface QuizAnswer {
  word: Word;
  chosen: Word;
  correct: boolean;
}

// ─── Theme ────────────────────────────────────────────────────────────────────

export interface Shadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}
