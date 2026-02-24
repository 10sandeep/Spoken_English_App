import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ViewStyle,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import wordsData from '../data/words.json';
import { saveQuizScore } from '../storage/storage';
import { Word, QuizQuestion, QuizAnswer, MainTabParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = BottomTabScreenProps<MainTabParamList, 'Quiz'>;

const QUIZ_SIZE = 10;
const words: Word[] = wordsData as Word[];

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestions(): QuizQuestion[] {
  const pool = shuffleArray(words).slice(0, QUIZ_SIZE);
  return pool.map(word => {
    const wrongOptions = shuffleArray(words.filter(w => w.id !== word.id)).slice(0, 3);
    const options = shuffleArray([word, ...wrongOptions]);
    return { word, options };
  });
}

const QuizScreen: React.FC<Props> = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState<number>(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const initQuiz = useCallback((): void => {
    setQuestions(buildQuestions());
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  }, []);

  useEffect(() => {
    initQuiz();
  }, [initQuiz]);

  if (!questions.length) return null;

  const q = questions[current];

  const handleSelect = async (option: Word): Promise<void> => {
    if (selected !== null) return;
    const isCorrect = option.id === q.word.id;
    setSelected(option.id);
    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(newScore);
    setAnswers(prev => [...prev, { word: q.word, chosen: option, correct: isCorrect }]);

    setTimeout(async () => {
      if (current + 1 >= QUIZ_SIZE) {
        await saveQuizScore(newScore, QUIZ_SIZE);
        setFinished(true);
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
      }
    }, 900);
  };

  if (finished) {
    const pct = Math.round((score / QUIZ_SIZE) * 100);
    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪';
    return (
      <ScrollView contentContainerStyle={styles.resultContainer}>
        <Text style={styles.resultEmoji}>{emoji}</Text>
        <Text style={styles.resultTitle}>Quiz Complete!</Text>
        <Text style={styles.resultScore}>{score}/{QUIZ_SIZE}</Text>
        <Text style={styles.resultPct}>{pct}% Correct</Text>

        <View style={styles.resultRow}>
          {answers.map((a, i) => (
            <View
              key={i}
              style={[
                styles.resultBadge,
                { backgroundColor: a.correct ? COLORS.success : COLORS.error },
              ]}
            >
              <Text style={styles.resultBadgeText}>{a.correct ? '✓' : '✗'}</Text>
            </View>
          ))}
        </View>

        <View style={styles.incorrectList}>
          {answers
            .filter(a => !a.correct)
            .map((a, i) => (
              <View key={i} style={styles.incorrectItem}>
                <Text style={styles.incorrectEnglish}>{a.word.english}</Text>
                <Text style={styles.incorrectArrow}>→</Text>
                <Text style={styles.incorrectOdia}>{a.word.odia}</Text>
              </View>
            ))}
        </View>

        <TouchableOpacity style={styles.restartBtn} onPress={initQuiz}>
          <Text style={styles.restartBtnText}>🔄 Play Again</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>
          Question {current + 1} of {QUIZ_SIZE}
        </Text>
        <Text style={styles.scoreLabel}>Score: {score}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${((current + 1) / QUIZ_SIZE) * 100}%` },
          ]}
        />
      </View>

      <View style={[styles.questionCard, SHADOWS.card as ViewStyle]}>
        <Text style={styles.questionHint}>What is the Odia meaning of?</Text>
        <Text style={styles.questionWord}>{q.word.english}</Text>
        <Text style={styles.questionCategory}>{q.word.category}</Text>
      </View>

      <View style={styles.options}>
        {q.options.map(option => {
          const isSelected = selected === option.id;
          const isCorrect = option.id === q.word.id;
          let bg = COLORS.card;
          let textColor = COLORS.text;
          if (isSelected && isCorrect) { bg = COLORS.success; textColor = '#FFF'; }
          else if (isSelected && !isCorrect) { bg = COLORS.error; textColor = '#FFF'; }
          else if (selected !== null && isCorrect) { bg = COLORS.success; textColor = '#FFF'; }

          return (
            <TouchableOpacity
              key={option.id}
              style={[styles.optionBtn, SHADOWS.card as ViewStyle, { backgroundColor: bg }]}
              onPress={() => handleSelect(option)}
              activeOpacity={0.85}
            >
              <Text style={[styles.optionText, { color: textColor }]}>{option.odia}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SIZES.lg },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SIZES.sm },
  progressLabel: { fontSize: 13, color: COLORS.textLight, fontWeight: '600' },
  scoreLabel: { fontSize: 13, color: COLORS.primary, fontWeight: '700' },
  progressTrack: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: SIZES.xl,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  questionCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.xl,
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  questionHint: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionWord: { fontSize: 42, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  questionCategory: { fontSize: 12, color: COLORS.primary, marginTop: 8, fontWeight: '600' },
  options: { gap: 12 },
  optionBtn: { borderRadius: SIZES.radius, padding: SIZES.md, alignItems: 'center' },
  optionText: { fontSize: 22, fontWeight: '700' },
  resultContainer: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    padding: SIZES.xl,
    paddingTop: 50,
  },
  resultEmoji: { fontSize: 80, marginBottom: 10 },
  resultTitle: { fontSize: 28, fontWeight: '800', color: COLORS.text },
  resultScore: { fontSize: 60, fontWeight: '800', color: COLORS.primary, marginTop: 8 },
  resultPct: { fontSize: 18, color: COLORS.textLight, marginBottom: SIZES.xl },
  resultRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: SIZES.lg,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  resultBadge: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  resultBadgeText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  incorrectList: { width: '100%', marginBottom: SIZES.xl },
  incorrectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF0F0',
    borderRadius: SIZES.radius,
    padding: SIZES.md,
    marginBottom: 8,
  },
  incorrectEnglish: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  incorrectArrow: { fontSize: 14, color: COLORS.textMuted },
  incorrectOdia: { fontSize: 15, color: COLORS.primary, fontWeight: '600' },
  restartBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: SIZES.radiusFull,
  },
  restartBtnText: { fontSize: 17, fontWeight: '800', color: '#FFF' },
});

export default QuizScreen;
