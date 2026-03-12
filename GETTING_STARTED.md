# ScoreX - Getting Started Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your free API keys
```

3. **Start development server**
```bash
npm start
```

4. **Run on device/simulator**
```bash
# Android
npm run android

# iOS (macOS only)
npm run ios

# Web
npm run web
```

## 📱 Development Workflow

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components (Loading, EmptyState, etc.)
│   ├── match/          # Match-specific components (MatchCard, MatchList)
│   └── navigation/     # Navigation components
├── screens/            # App screens
│   ├── home/          # Home screen with match tabs
│   ├── match/         # Match detail screen
│   └── favorites/     # Favorites screen
├── api/               # API layer and caching
├── hooks/             # Custom React hooks
├── theme/             # Design tokens and themes
├── utils/             # Helper functions
├── constants/         # App constants
├── types/             # TypeScript definitions
└── assets/            # Images, fonts, Lottie files
```

### Key Features Implemented

✅ **Core Architecture**
- React Native with Expo
- TypeScript strict mode
- Modular folder structure
- Path aliases (@/ imports)

✅ **Navigation**
- Bottom tabs (Home, Favorites)
- Stack navigation for match details
- Type-safe navigation params

✅ **Theme System**
- Dark/light mode support
- Design tokens (colors, spacing, typography)
- Consistent styling across components

✅ **Components**
- MatchCard with live indicators
- Skeleton loaders for better UX
- Empty states with Lottie animations
- Responsive design

✅ **API Layer**
- Free cricket API integration
- Rate limiting and error handling
- Mock data for development
- Fallback API support

✅ **Performance**
- React Query for data caching
- Optimized FlatList rendering
- Minimal re-renders with React.memo
- Efficient animation usage

## 🎨 UI/UX Guidelines

### Design Principles
- **Clean & Minimal**: International-level sports app aesthetic
- **Performance First**: Smooth on low-end devices
- **Accessibility**: Screen reader support, proper touch targets
- **Consistent**: Unified design language throughout

### Color Usage
- **Primary Blue** (#1E88E5): Main actions, navigation
- **Live Green** (#43A047): Live match indicators
- **Upcoming Orange** (#FF9800): Future matches
- **Finished Gray** (#757575): Completed matches

### Animation Guidelines
- **Subtle**: Enhance UX, don't distract
- **Purposeful**: Each animation has a clear purpose
- **Lightweight**: Use optimized Lottie files
- **Performance**: 60fps target on all devices

## 🔧 API Configuration

### Free Cricket APIs

1. **CricAPI** (Primary)
   - 100 requests/day free tier
   - Sign up: https://www.cricapi.com/
   - Environment: `EXPO_PUBLIC_CRICAPI_KEY`

2. **API-Sports** (Backup)
   - 100 requests/day free tier
   - Sign up: https://api-sports.io/cricket
   - Environment: `EXPO_PUBLIC_API_SPORTS_KEY`

### Rate Limiting
- 1 request/second maximum
- Automatic fallback to backup API
- Graceful degradation with cached data

## 📊 Performance Targets

| Metric | Target | Implementation |
|--------|--------|----------------|
| App Startup | < 2s | Optimized bundle, lazy loading |
| Screen Transitions | < 300ms | React Navigation optimizations |
| API Response | < 500ms | Caching, background updates |
| Memory Usage | < 100MB | Efficient component design |
| Battery Impact | Minimal | 30-60s polling, optimized animations |

## 🧪 Testing

### Linting
```bash
npm run lint        # Check for lint errors
npm run lint:fix    # Auto-fix lint issues
```

### Code Quality
- ESLint + TypeScript rules
- Prettier formatting
- React hooks rules
- Accessibility checks

## 🚀 Building for Production

### Android
```bash
npm run build:android
```

### iOS
```bash
npm run build:ios
```

### Optimization Checklist
- [ ] Bundle size analysis
- [ ] Memory leak testing
- [ ] Performance profiling
- [ ] Accessibility audit
- [ ] API rate limit testing

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
```bash
npx expo start --clear
```

2. **TypeScript errors**
```bash
npm run lint:fix
```

3. **API rate limits**
- Check .env file for correct API keys
- Monitor request count in API dashboards
- Use mock data for development

4. **Animation performance**
- Reduce Lottie file complexity
- Check device performance profiles
- Use `useNativeDriver: true` where possible

## 📚 Next Steps

### Phase 1 Enhancements
- [ ] Real-time WebSocket integration
- [ ] Push notifications for live matches
- [ ] Advanced match statistics
- [ ] Team profiles and history

### Phase 2 Features
- [ ] User authentication
- [ ] Match predictions
- [ ] Social features
- [ ] Video highlights

### Phase 3 Scaling
- [ ] Multiple sports support
- [ ] Premium features
- [ ] Analytics integration
- [ ] A/B testing framework

## 🤝 Contributing

1. Follow the existing code style
2. Add TypeScript types for new components
3. Test on multiple devices
4. Update documentation
5. Use semantic commit messages

## 📄 License

MIT License - see LICENSE file for details
