import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../utils/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const { user, loading } = useAuth();
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      if (!loading) {
        navigation.replace(user ? 'MainTabs' : 'Login');
      }
    }, 2200);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  return (
    <View style={styles.container}>
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <Animated.View
        style={[
          styles.logoWrap,
          { transform: [{ scale: scaleAnim }], opacity: fadeAnim },
        ]}
      >
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>🅾</Text>
        </View>
        <Text style={styles.appName}>Learn English</Text>
        <Text style={styles.appNameOdia}>ଓଡ଼ିଆ</Text>
        <Text style={styles.tagline}>ଓଡ଼ିଆ ଭାଷାରେ ଇଂରାଜୀ ଶିଖନ୍ତୁ</Text>
      </Animated.View>

      <Animated.Text style={[styles.footer, { opacity: fadeAnim }]}>
        Made with ❤️ for Odia speakers
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgCircle1: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -80,
  },
  bgCircle2: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -40,
    left: -60,
  },
  logoWrap: { alignItems: 'center' },
  logoBox: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  logoIcon: { fontSize: 52 },
  appName: { fontSize: 36, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  appNameOdia: { fontSize: 26, fontWeight: '700', color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 12, letterSpacing: 0.3 },
  footer: { position: 'absolute', bottom: 40, fontSize: 13, color: 'rgba(255,255,255,0.6)' },
});

export default SplashScreen;
