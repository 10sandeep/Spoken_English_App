import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ViewStyle,
  ListRenderItem,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import sentencesData from '../data/sentences.json';
import { Sentence, RootStackParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'LearnSentences'>;

const sentences: Sentence[] = sentencesData as Sentence[];

const LearnSentencesScreen: React.FC<Props> = () => {
  const renderItem: ListRenderItem<Sentence> = ({ item, index }) => (
    <View style={[styles.card, SHADOWS.card as ViewStyle]}>
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{index + 1}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.english}>{item.english}</Text>
        <View style={styles.divider} />
        <Text style={styles.odia}>{item.odia}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>💬 Common Sentences</Text>
        <Text style={styles.bannerSubtitle}>
          Tap any sentence to practice saying it aloud
        </Text>
      </View>
      <FlatList
        data={sentences}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  banner: { backgroundColor: COLORS.secondary, padding: SIZES.lg, paddingBottom: 20 },
  bannerTitle: { fontSize: 20, fontWeight: '800', color: '#FFF', marginBottom: 4 },
  bannerSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  list: { padding: SIZES.lg, gap: 12 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  numberText: { fontSize: 14, fontWeight: '800', color: '#FFF' },
  content: { flex: 1 },
  english: { fontSize: 16, fontWeight: '700', color: COLORS.text, lineHeight: 22 },
  divider: {
    width: 30,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
    marginVertical: 8,
  },
  odia: { fontSize: 15, color: COLORS.primary, fontWeight: '600', lineHeight: 22 },
});

export default LearnSentencesScreen;
