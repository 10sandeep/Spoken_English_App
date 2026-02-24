import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ViewStyle,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { getProgress, resetProgress } from '../storage/storage';
import { Progress, MainTabParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = BottomTabScreenProps<MainTabParamList, 'Progress'>;

const TOTAL_WORDS = 20;

interface StatCardProps {
  icon: string;
  value: string | number;
  label: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color }) => (
  <View style={[styles.statCard, SHADOWS.card as ViewStyle]}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ProgressScreen: React.FC<Props> = () => {
  const [progress, setProgress] = useState<Progress | null>(null);

  useFocusEffect(
    useCallback(() => {
      getProgress().then(setProgress);
    }, []),
  );

  if (!progress) return null;

  const wordsLearned = progress.wordsLearned.length;
  const wordsPct = Math.round((wordsLearned / TOTAL_WORDS) * 100);
  const totalQuizzes = progress.totalQuizzes ?? 0;
  const bestScore =
    progress.quizScores.length
      ? Math.max(...progress.quizScores.map(s => Math.round((s.score / s.total) * 100)))
      : 0;
  const avgScore =
    progress.quizScores.length
      ? Math.round(
          progress.quizScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) /
            progress.quizScores.length,
        )
      : 0;

  const handleReset = (): void => {
    Alert.alert('Reset Progress', 'Are you sure? This will clear all your progress.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await resetProgress();
          setProgress(await getProgress());
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>📊 My Progress</Text>
        <Text style={styles.heroSubtitle}>ଆପଣଙ୍କ ଅଗ୍ରଗତି ଦେଖନ୍ତୁ</Text>
      </View>

      <View style={[styles.section, SHADOWS.card as ViewStyle]}>
        <Text style={styles.sectionTitle}>📚 Words Learned</Text>
        <View style={styles.bigNumberRow}>
          <Text style={styles.bigNumber}>{wordsLearned}</Text>
          <Text style={styles.bigNumberTotal}>/{TOTAL_WORDS}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${wordsPct}%`, backgroundColor: COLORS.primary }]} />
        </View>
        <Text style={styles.pctLabel}>{wordsPct}% complete</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard icon="🧠" value={totalQuizzes} label="Quizzes Taken" color={COLORS.primary} />
        <StatCard icon="🏆" value={`${bestScore}%`} label="Best Score" color={COLORS.success} />
        <StatCard icon="📈" value={`${avgScore}%`} label="Average Score" color={COLORS.secondaryLight} />
        <StatCard icon="🔥" value={wordsLearned} label="Words Mastered" color={COLORS.warning} />
      </View>

      {progress.quizScores.length > 0 && (
        <View style={[styles.section, SHADOWS.card as ViewStyle]}>
          <Text style={styles.sectionTitle}>📝 Quiz History</Text>
          {[...progress.quizScores]
            .reverse()
            .slice(0, 5)
            .map((s, i) => {
              const pct = Math.round((s.score / s.total) * 100);
              const date = new Date(s.date).toLocaleDateString();
              return (
                <View key={i} style={styles.historyRow}>
                  <Text style={styles.historyDate}>{date}</Text>
                  <View style={styles.historyBar}>
                    <View style={[styles.historyFill, { width: `${pct}%` }]} />
                  </View>
                  <Text style={styles.historyScore}>{s.score}/{s.total}</Text>
                </View>
              );
            })}
        </View>
      )}

      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetText}>🗑 Reset All Progress</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.lg, paddingBottom: 40, gap: SIZES.lg },
  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.lg,
  },
  heroTitle: { fontSize: 22, fontWeight: '800', color: '#FFF', marginBottom: 4 },
  heroSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  section: { backgroundColor: COLORS.card, borderRadius: SIZES.radiusLg, padding: SIZES.lg },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  bigNumberRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 10 },
  bigNumber: { fontSize: 52, fontWeight: '800', color: COLORS.primary },
  bigNumberTotal: { fontSize: 24, color: COLORS.textLight, marginLeft: 4 },
  track: { height: 10, backgroundColor: COLORS.border, borderRadius: 5, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5 },
  pctLabel: { fontSize: 13, color: COLORS.textLight, marginTop: 6 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SIZES.md },
  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.md,
    width: '47%',
    alignItems: 'center',
  },
  statIcon: { fontSize: 28, marginBottom: 6 },
  statValue: { fontSize: 28, fontWeight: '800' },
  statLabel: { fontSize: 12, color: COLORS.textLight, marginTop: 2, textAlign: 'center' },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  historyDate: { fontSize: 12, color: COLORS.textMuted, width: 80 },
  historyBar: { flex: 1, height: 8, backgroundColor: COLORS.border, borderRadius: 4, overflow: 'hidden' },
  historyFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  historyScore: { fontSize: 13, fontWeight: '700', color: COLORS.text, width: 35, textAlign: 'right' },
  resetBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.error,
    borderRadius: SIZES.radiusFull,
    padding: 14,
    alignItems: 'center',
  },
  resetText: { color: COLORS.error, fontWeight: '700', fontSize: 14 },
});

export default ProgressScreen;
