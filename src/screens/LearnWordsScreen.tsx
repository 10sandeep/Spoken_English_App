import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
  ViewStyle,
  ListRenderItem,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import wordsData from '../data/words.json';
import { markWordLearned, getProgress } from '../storage/storage';
import { Word, MainTabParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = BottomTabScreenProps<MainTabParamList, 'LearnWords'>;

const CATEGORIES = ['All', 'Fruits', 'Nature', 'Animals', 'Food', 'Family', 'Places', 'Objects', 'People'];
const words: Word[] = wordsData as Word[];

const LearnWordsScreen: React.FC<Props> = () => {
  const [selected, setSelected] = useState<Word | null>(null);
  const [learnedIds, setLearnedIds] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    getProgress().then(p => setLearnedIds(p.wordsLearned));
  }, []);

  const filtered: Word[] =
    activeCategory === 'All' ? words : words.filter(w => w.category === activeCategory);

  const handleWordPress = async (word: Word): Promise<void> => {
    setSelected(word);
    if (!learnedIds.includes(word.id)) {
      await markWordLearned(word.id);
      setLearnedIds(prev => [...prev, word.id]);
    }
  };

  const renderWord: ListRenderItem<Word> = ({ item }) => {
    const isLearned = learnedIds.includes(item.id);
    return (
      <TouchableOpacity
        style={[styles.wordCard, SHADOWS.card as ViewStyle, isLearned && styles.wordCardLearned]}
        onPress={() => handleWordPress(item)}
        activeOpacity={0.85}
      >
        <View style={styles.wordLeft}>
          <Text style={styles.englishWord}>{item.english}</Text>
          <Text style={styles.odiaWord}>{item.odia}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
        <View style={styles.wordRight}>
          {isLearned && (
            <View style={styles.learnedBadge}>
              <Text style={styles.learnedText}>✓</Text>
            </View>
          )}
          <Text style={styles.arrow}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Category Filter */}
      <View style={styles.filterWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
          bounces={true}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.filterChip,
                activeCategory === cat && styles.filterChipActive,
              ]}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.filterText,
                  activeCategory === cat && styles.filterTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statsText}>
          {learnedIds.length}/{words.length} words learned
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${(learnedIds.length / words.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderWord}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Word Detail Modal */}
      <Modal
        visible={!!selected}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalCategory}>{selected?.category}</Text>
            <Text style={styles.modalEnglish}>{selected?.english}</Text>
            <View style={styles.divider} />
            <Text style={styles.modalOdiaLabel}>ଓଡ଼ିଆ ଅର୍ଥ</Text>
            <Text style={styles.modalOdia}>{selected?.odia}</Text>
            <View style={styles.learnedConfirm}>
              <Text style={styles.learnedConfirmText}>✅ Marked as Learned!</Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
              <Text style={styles.closeBtnText}>Got it!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  // Filter wrapper gives a solid background so chips never blend into the screen
  filterWrapper: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 2,
  },
  filterRow: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.sm,
    gap: 8,
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: SIZES.radiusFull,
    backgroundColor: '#FFFFFF',          // solid white so chip is always visible
    borderWidth: 1.5,
    borderColor: COLORS.primary,         // colored border for unselected state
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,              // matches border so unselected chips are readable
  },
  filterTextActive: { color: '#FFFFFF' },

  statsRow: { paddingHorizontal: SIZES.lg, marginTop: SIZES.md, marginBottom: SIZES.sm },
  statsText: { fontSize: 13, color: COLORS.textLight, marginBottom: 6 },
  progressBar: { height: 6, backgroundColor: COLORS.border, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  list: { padding: SIZES.lg, gap: 10 },
  wordCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: SIZES.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordCardLearned: { borderLeftWidth: 4, borderLeftColor: COLORS.success },
  wordLeft: { flex: 1 },
  englishWord: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  odiaWord: { fontSize: 16, color: COLORS.primary, marginTop: 2, fontWeight: '600' },
  category: { fontSize: 11, color: COLORS.textMuted, marginTop: 4, textTransform: 'uppercase' },
  wordRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  learnedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnedText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  arrow: { fontSize: 24, color: COLORS.textMuted },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SIZES.xl,
    alignItems: 'center',
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginBottom: SIZES.lg,
  },
  modalCategory: {
    fontSize: 12,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  modalEnglish: { fontSize: 42, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  divider: { width: 60, height: 3, backgroundColor: COLORS.primary, borderRadius: 2, marginVertical: 16 },
  modalOdiaLabel: { fontSize: 13, color: COLORS.textLight, marginBottom: 8 },
  modalOdia: { fontSize: 32, color: COLORS.primary, fontWeight: '700', textAlign: 'center' },
  learnedConfirm: {
    marginTop: SIZES.lg,
    backgroundColor: '#E8FAF3',
    paddingHorizontal: SIZES.lg,
    paddingVertical: 10,
    borderRadius: SIZES.radiusFull,
  },
  learnedConfirmText: { fontSize: 14, color: COLORS.success, fontWeight: '600' },
  closeBtn: {
    marginTop: SIZES.lg,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: SIZES.radiusFull,
  },
  closeBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});

export default LearnWordsScreen;