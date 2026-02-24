import React from 'react';
import { Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import LearnWordsScreen from '../screens/LearnWordsScreen';
import LearnSentencesScreen from '../screens/LearnSentencesScreen';
import QuizScreen from '../screens/QuizScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { RootStackParamList, MainTabParamList } from '../types';
import { COLORS } from '../utils/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// ─── Icon asset map ───────────────────────────────────────────────────────────
// One PNG per tab. tintColor recolours the same file for active/inactive states.
// Icons should ideally be single-colour silhouettes (white or black) for
// tintColor to work correctly. Adjust filenames to match your assets/icons/ folder.
const TAB_ICONS: Record<keyof MainTabParamList, ReturnType<typeof require>> = {
  Home:       require('../assets/home.png'),
  LearnWords: require('../assets/words.png'),
  Quiz:       require('../assets/quiz.png'),
  Progress:   require('../assets/progress.png'),
  Profile:    require('../assets/profile.png'),
};

// ─── Tab navigator ────────────────────────────────────────────────────────────
const MainTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, size }) => (
        <Image
          source={TAB_ICONS[route.name as keyof MainTabParamList]}
          style={{
            width: size,
            height: size,
            resizeMode: 'contain',
            tintColor: focused ? COLORS.primary : COLORS.textMuted,
          }}
        />
      ),
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textMuted,
      tabBarStyle: {
        backgroundColor: '#FFFFFF',
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        height: 65,
        paddingBottom: 10,
        paddingTop: 8,
      },
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      headerStyle: { backgroundColor: COLORS.background },
      headerTitleStyle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
      headerShadowVisible: false,
    })}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Home', headerTitle: '🎓 Learn English Odia' }}
    />
    <Tab.Screen
      name="LearnWords"
      component={LearnWordsScreen}
      options={{ title: 'Words', headerTitle: '📚 Learn Words' }}
    />
    <Tab.Screen
      name="Quiz"
      component={QuizScreen}
      options={{ title: 'Quiz', headerTitle: '🧠 Quiz' }}
    />
    <Tab.Screen
      name="Progress"
      component={ProgressScreen}
      options={{ title: 'Progress', headerTitle: '📊 My Progress' }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: 'Profile', headerTitle: '👤 Profile' }}
    />
  </Tab.Navigator>
);

// ─── Root stack ───────────────────────────────────────────────────────────────
const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash"   component={SplashScreen} />
      <Stack.Screen name="Login"    component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="LearnSentences"
        component={LearnSentencesScreen}
        options={{
          headerShown: true,
          title: '💬 Learn Sentences',
          headerStyle: { backgroundColor: COLORS.background },
          headerTitleStyle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
          headerShadowVisible: false,
          headerTintColor: COLORS.primary,
        }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;