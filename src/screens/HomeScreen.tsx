import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ViewStyle } from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList, MainTabParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface MenuItem {
  icon: ReturnType<typeof require>;
  title: string;
  subtitle: string;
  screen: keyof RootStackParamList | keyof MainTabParamList;
  color: string;
  bg: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    icon: require('../assets/words.png'),
    title: 'Learn Words',
    subtitle: 'ଶବ୍ଦ ଶିଖନ୍ତୁ',
    screen: 'LearnWords',
    color: '#FF6B35',
    bg: '#FFF0EB',
  },
  {
    icon: require('../assets/sentence.png'),
    title: 'Learn Sentences',
    subtitle: 'ବାକ୍ୟ ଶିଖନ୍ତୁ',
    screen: 'LearnSentences',
    color: '#2D6A4F',
    bg: '#E8F5F0',
  },
  {
    icon: require('../assets/quiz.png'),
    title: 'Take a Quiz',
    subtitle: 'ଜ୍ଞାନ ପରୀକ୍ଷା',
    screen: 'Quiz',
    color: '#7B2D8B',
    bg: '#F5EBF7',
  },
  {
    icon: require('../assets/progress.png'),
    title: 'My Progress',
    subtitle: 'ମୋ ଅଗ୍ରଗତି',
    screen: 'Progress',
    color: '#1565C0',
    bg: '#E8F0FB',
  },
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] ?? 'Learner';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>ନମସ୍କାର, {firstName}! 👋</Text>
          <Text style={styles.subGreeting}>Ready to learn English today?</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstName.charAt(0).toUpperCase()}</Text>
        </View>
      </View>

      {/* Daily Tip */}
      <View style={[styles.tipCard, SHADOWS.card as ViewStyle]}>
        <Text style={styles.tipLabel}>💡 Daily Tip</Text>
        <Text style={styles.tipText}>
          Practice 10 words every day to become fluent in English faster!
        </Text>
        <Text style={styles.tipOdia}>ପ୍ରତିଦିନ ୧୦ ଟି ଶବ୍ଦ ଅଭ୍ୟାସ କରନ୍ତୁ</Text>
      </View>

      {/* Menu Grid */}
      <Text style={styles.sectionTitle}>What would you like to do?</Text>
      <View style={styles.grid}>
        {MENU_ITEMS.map(item => (
          <TouchableOpacity
            key={item.screen}
            style={[styles.menuCard, SHADOWS.card as ViewStyle]}
            onPress={() => navigation.navigate(item.screen as any)}
            activeOpacity={0.85}
          >
            <View style={[styles.iconWrap, { backgroundColor: item.bg }]}>
              <Image
                source={item.icon}
                style={[styles.menuIcon, { tintColor: item.color }]}
              />
            </View>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.lg, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  greeting: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  subGreeting: { fontSize: 14, color: COLORS.textLight, marginTop: 2 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '800', color: '#FFF' },
  tipCard: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.lg,
    marginBottom: SIZES.xl,
  },
  tipLabel: { fontSize: 13, fontWeight: '700', color: 'rgba(255,255,255,0.8)', marginBottom: 6 },
  tipText: { fontSize: 15, color: '#FFFFFF', fontWeight: '600', lineHeight: 22 },
  tipOdia: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: SIZES.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SIZES.md },
  menuCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.md,
    width: '47%',
    alignItems: 'center',
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  menuIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  menuTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  menuSubtitle: { fontSize: 12, color: COLORS.textLight, marginTop: 4, textAlign: 'center' },
});

export default HomeScreen;