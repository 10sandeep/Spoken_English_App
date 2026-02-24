import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Progress, AuthResult, QuizScore } from '../types';

const KEYS = {
  SESSION: 'user_session',
  PROGRESS: 'user_progress',
  USERS_DB: 'users_db',
} as const;

// ─── Auth ────────────────────────────────────────────────────────────────────

export const registerUser = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthResult> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.USERS_DB);
    const users: User[] = raw ? JSON.parse(raw) : [];

    const exists = users.find(u => u.email === email);
    if (exists) return { success: false, message: 'Email already registered.' };

    const newUser: User = { id: Date.now(), name, email, password };
    users.push(newUser);
    await AsyncStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
    return { success: true };
  } catch {
    return { success: false, message: 'Something went wrong.' };
  }
};

export const loginUser = async (
  email: string,
  password: string,
): Promise<AuthResult> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.USERS_DB);
    const users: User[] = raw ? JSON.parse(raw) : [];

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password.' };

    await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    return { success: true, user };
  } catch {
    return { success: false, message: 'Something went wrong.' };
  }
};

export const logoutUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(KEYS.SESSION);
};

export const getSession = async (): Promise<User | null> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// ─── Progress ────────────────────────────────────────────────────────────────

const defaultProgress: Progress = {
  wordsLearned: [],
  sentencesLearned: [],
  quizScores: [],
  totalQuizzes: 0,
};

export const getProgress = async (): Promise<Progress> => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.PROGRESS);
    return raw ? JSON.parse(raw) : defaultProgress;
  } catch {
    return defaultProgress;
  }
};

export const markWordLearned = async (wordId: number): Promise<void> => {
  try {
    const progress = await getProgress();
    if (!progress.wordsLearned.includes(wordId)) {
      progress.wordsLearned.push(wordId);
      await AsyncStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
    }
  } catch {}
};

export const saveQuizScore = async (
  score: number,
  total: number,
): Promise<void> => {
  try {
    const progress = await getProgress();
    const entry: QuizScore = { score, total, date: new Date().toISOString() };
    progress.quizScores.push(entry);
    progress.totalQuizzes += 1;
    await AsyncStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
  } catch {}
};

export const resetProgress = async (): Promise<void> => {
  await AsyncStorage.setItem(KEYS.PROGRESS, JSON.stringify(defaultProgress));
};
