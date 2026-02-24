# 🎓 Learn English Odia — React Native CLI (TypeScript)

A production-ready Android app for Odia-speaking users to learn English, built with **React Native CLI + TypeScript**.

---

## 📁 Project Structure

```
LearnEnglishOdia/
├── App.tsx                             ← Root component
├── tsconfig.json                       ← TypeScript config (strict mode)
├── package.json
├── babel.config.js
└── src/
    ├── types/
    │   └── index.ts                    ← All interfaces & types
    ├── components/
    │   ├── Button.tsx
    │   └── Input.tsx
    ├── context/
    │   └── AuthContext.tsx             ← AuthContextType, AuthProvider, useAuth
    ├── data/
    │   ├── words.json
    │   └── sentences.json
    ├── navigation/
    │   └── AppNavigator.tsx            ← Typed Stack + Tab navigators
    ├── screens/
    │   ├── SplashScreen.tsx
    │   ├── LoginScreen.tsx
    │   ├── RegisterScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── LearnWordsScreen.tsx
    │   ├── LearnSentencesScreen.tsx
    │   ├── QuizScreen.tsx
    │   ├── ProgressScreen.tsx
    │   └── ProfileScreen.tsx
    ├── storage/
    │   └── storage.ts                  ← Typed AsyncStorage helpers
    └── utils/
        └── theme.ts                    ← Typed color/size constants
```

---

## 🔑 Key TypeScript Features Used

| Feature | Where |
|---------|-------|
| `interface` for all data models | `src/types/index.ts` |
| Typed navigation params (`RootStackParamList`, `MainTabParamList`) | `src/types/index.ts` |
| `NativeStackScreenProps<>` & `BottomTabScreenProps<>` | All screen files |
| `React.FC<Props>` for all components | All screens & components |
| `useState<T>` with explicit generics | All screens |
| Strict null checks (`??`, optional chaining) | Throughout |
| `as const` for theme constants | `theme.ts` |
| `Record<K, V>` for tab icons map | `AppNavigator.tsx` |
| Generic `shuffleArray<T>` function | `QuizScreen.tsx` |

---

## 🚀 Setup

### Step 1 — Prerequisites

Ensure your React Native environment is ready:
- Node.js ≥ 18
- JDK 17
- Android Studio + emulator or device
- TypeScript knowledge (helpful but not required)

> 📖 https://reactnative.dev/docs/environment-setup

---

### Step 2 — Create the project

```bash
npx react-native@latest init LearnEnglishOdia --template react-native-template-typescript
cd LearnEnglishOdia
```

---

### Step 3 — Install dependencies

```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npm install @react-native-async-storage/async-storage
npm install react-native-screens react-native-safe-area-context
```

---

### Step 4 — Replace source files

Copy the following from this zip into your project:
- `App.tsx` (replace the generated one)
- `tsconfig.json` (replace the generated one)
- `src/` folder (entire folder)

---

### Step 5 — Type-check before running

```bash
npm run type-check
# Should output: no errors
```

---

### Step 6 — Run on Android

```bash
npx react-native run-android
```

---

## ✅ TypeScript Strict Mode

`tsconfig.json` enables:
- `strict: true`
- `noImplicitAny: true`
- `strictNullChecks: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `resolveJsonModule: true` (for importing `.json` files)

---

## ➕ Adding More Words

Edit `src/data/words.json`. TypeScript will automatically infer the `Word[]` type via `resolveJsonModule`.

```json
{
  "id": 21,
  "english": "Star",
  "odia": "ତାରା",
  "category": "Nature"
}
```

---

## 🔮 Future Enhancements

- 🔊 `react-native-tts` for pronunciation
- 🌐 Firebase with `@types/firebase`
- 🏅 Achievements system
- 🌙 Dark mode via `useColorScheme()`
- 📖 Grammar lessons

---

**ଓଡ଼ିଆ ଭାଷାରୁ ଇଂରାଜୀ ଶିଖନ୍ତୁ! 🙏**
