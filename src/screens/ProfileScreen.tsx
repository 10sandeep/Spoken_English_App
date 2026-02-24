import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList, MainTabParamList } from '../types';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface InfoRow {
  label: string;
  value: string | undefined;
  icon: string;
}

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = (): void => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          navigation.replace('Login');
        },
      },
    ]);
  };

  const INFO_ROWS: InfoRow[] = [
    { label: 'Full Name', value: user?.name, icon: '👤' },
    { label: 'Email', value: user?.email, icon: '📧' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0)?.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🌟 English Learner</Text>
        </View>
      </View>

      <View style={[styles.infoCard, SHADOWS.card as object]}>
        <Text style={styles.sectionTitle}>Account Details</Text>
        {INFO_ROWS.map((row, i) => (
          <View
            key={i}
            style={[styles.infoRow, i < INFO_ROWS.length - 1 && styles.infoRowBorder]}
          >
            <Text style={styles.infoIcon}>{row.icon}</Text>
            <View>
              <Text style={styles.infoLabel}>{row.label}</Text>
              <Text style={styles.infoValue}>{row.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={[styles.infoCard, SHADOWS.card as object]}>
        <Text style={styles.sectionTitle}>About App</Text>
        <View style={styles.aboutRow}>
          <Text style={styles.aboutIcon}>📱</Text>
          <View>
            <Text style={styles.infoLabel}>App Name</Text>
            <Text style={styles.infoValue}>Learn English Odia</Text>
          </View>
        </View>
        <View style={[styles.aboutRow, styles.infoRowBorder]}>
          <Text style={styles.aboutIcon}>🗣️</Text>
          <View>
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValue}>Odia (ଓଡ଼ିଆ)</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.lg, paddingBottom: 40, gap: SIZES.lg },
  avatarSection: { alignItems: 'center', paddingVertical: SIZES.lg },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { fontSize: 40, fontWeight: '800', color: '#FFF' },
  name: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  email: { fontSize: 14, color: COLORS.textLight, marginTop: 4 },
  badge: {
    marginTop: 10,
    backgroundColor: '#FFF8E7',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
    borderWidth: 1.5,
    borderColor: COLORS.warning,
  },
  badgeText: { fontSize: 13, fontWeight: '700', color: '#B7791F' },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.lg,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textLight,
    marginBottom: SIZES.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  infoRowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  infoIcon: { fontSize: 22 },
  infoLabel: { fontSize: 12, color: COLORS.textMuted, marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  aboutRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  aboutIcon: { fontSize: 22 },
  logoutBtn: {
    backgroundColor: '#FFF0F0',
    borderRadius: SIZES.radiusFull,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.error,
  },
  logoutText: { color: COLORS.error, fontSize: 16, fontWeight: '700' },
});

export default ProfileScreen;
