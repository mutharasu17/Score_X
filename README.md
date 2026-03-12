# ScoreX - High-Performance Cricket Mobile App

A premium, international-level cricket mobile application built with React Native and Expo.

## 🏏 Features

- **Live Cricket Scores**: Real-time match updates with optimized polling
- **Match Categories**: Live / Upcoming / Finished matches
- **Detailed Match View**: Summary, Scorecard, and Match Info tabs
- **Favorites System**: Save your favorite teams and matches
- **Dark Mode**: Full theme support with smooth transitions
- **Performance Optimized**: Runs smoothly on low-end devices
- **Offline Support**: Graceful handling of network issues

## 🚀 Tech Stack

- **React Native (Expo)** - Cross-platform mobile framework
- **TypeScript** - Type-safe development
- **React Navigation** - Navigation and routing
- **TanStack Query** - Data caching and synchronization
- **Lottie** - Smooth animations (free files only)
- **Free Cricket APIs** - No paid services

## 📱 Performance Targets

- Server load/temperature: ~7.5
- Polling interval: 30-60 seconds for live data
- Aggressive caching with React Query
- Optimized for slow networks
- Minimal re-renders with FlatList optimizations

## 🏗️ Architecture

```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
├── navigation/         # Navigation configuration
├── api/               # API layer and caching
├── hooks/             # Custom React hooks
├── theme/             # Design tokens and themes
├── types/             # TypeScript definitions
├── utils/             # Helper functions
├── constants/         # App constants
└── assets/            # Images, fonts, Lottie files
```

## 🎨 UI/UX Principles

- Clean, minimalistic design
- International-level quality
- Smooth micro-interactions
- Skeleton loaders over spinners
- Professional sports app aesthetic

## 📋 Development

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on Android
npx expo start --android
```

## 🌟 Animation Usage

- **Cricket Loading**: App startup and data loading
- **Live Pulse**: Subtle indicator for live matches
- **Empty States**: No matches/internet scenarios
- **Refresh**: Pull-to-refresh interactions
