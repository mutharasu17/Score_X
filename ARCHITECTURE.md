# ScoreX App Architecture

## 📱 Screen Flow

```
Splash Screen
    ↓
Main App (Bottom Tabs)
├── Home (Stack Navigator)
│   ├── Live Matches (Default)
│   ├── Upcoming Matches
│   └── Finished Matches
├── Favorites
└── Match Detail (Stack Navigator)
    ├── Summary (Default)
    ├── Scorecard
    └── Info
```

## 🏗️ Component Structure

### Core Components
- **MatchCard**: Display match information with score
- **SkeletonLoader**: Loading placeholder for lists
- **TabBar**: Custom bottom navigation
- **ScoreHeader**: Sticky header in match detail
- **EmptyState**: No data illustrations with Lottie

### Screen Components
- **HomeScreen**: Main match listing with tabs
- **MatchDetailScreen**: Detailed match information
- **FavoritesScreen**: Saved matches/teams
- **SettingsScreen**: App preferences

## 🎨 Design System

### Color Palette (Dark Mode)
- Primary: #1E88E5 (Blue)
- Secondary: #43A047 (Green for live)
- Background: #121212
- Surface: #1E1E1E
- Text: #FFFFFF
- Text Secondary: #B0B0B0

### Typography
- Headline: 24px, Bold
- Title: 20px, Medium
- Body: 16px, Regular
- Caption: 14px, Regular

### Spacing
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px

## 🚀 Performance Strategy

### Data Management
- **TanStack Query**: 5-minute cache for static data
- **Live Polling**: 30-second intervals for live matches
- **Background Updates**: Silent refresh every 2 minutes
- **Offline Support**: Cached data with freshness indicators

### Rendering Optimizations
- **FlatList**: Optimized list rendering with getItemLayout
- **React.memo**: Prevent unnecessary re-renders
- **useMemo/useCallback**: Optimize expensive computations
- **Image Caching**: Preload and cache team logos

### Network Strategy
- **Request Deduplication**: Prevent duplicate API calls
- **Exponential Backoff**: Handle API rate limits
- **Fallback Data**: Show cached data on failures
- **Minimal Payloads**: Request only necessary fields

## 🎭 Animation Map

| Location | Animation | Purpose | Source |
|----------|-----------|---------|---------|
| App Start | cricket-loading.json | Initial loading | LottieFiles (Free) |
| Live Match | live-pulse.json | Subtle live indicator | LottieFiles (Free) |
| Empty State | empty-cricket.json | No matches screen | LottieFiles (Free) |
| Pull Refresh | refresh-arrow.json | Refresh indicator | LottieFiles (Free) |
| Tab Switch | slide-transition.json | Smooth tab changes | LottieFiles (Free) |

## 📊 API Integration

### Free Cricket APIs
1. **CricAPI** (cricapi.com)
   - 100 requests/day free tier
   - Live scores, match info
   - Rate limiting: 1 request/second

2. **API-SPORTS** (api-sports.io)
   - 100 requests/day free tier
   - Comprehensive cricket data
   - Backup data source

### Caching Strategy
```typescript
// React Query Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
});
```

## 🔧 Development Workflow

### Folder Structure
```
src/
├── components/
│   ├── common/          # Generic components
│   ├── match/           # Match-specific components
│   └── navigation/      # Navigation components
├── screens/
│   ├── home/           # Home screen components
│   ├── match/          # Match detail components
│   └── favorites/      # Favorites components
├── api/
│   ├── cricket-api.ts   # API client
│   ├── queries.ts       # React Query hooks
│   └── types.ts         # API response types
├── hooks/
│   ├── use-matches.ts   # Match data hook
│   ├── use-favorites.ts # Favorites management
│   └── use-theme.ts     # Theme management
├── theme/
│   ├── colors.ts        # Color definitions
│   ├── typography.ts    # Font configurations
│   └── spacing.ts       # Spacing constants
├── utils/
│   ├── date.ts          # Date formatting
│   ├── score.ts         # Score formatting
│   └── validation.ts    # Input validation
└── constants/
    ├── api.ts           # API endpoints
    ├── navigation.ts    # Route names
    └── storage.ts       # Storage keys
```

## 🎯 Quality Standards

### Code Quality
- TypeScript strict mode
- ESLint + Prettier configuration
- Component documentation with JSDoc
- Unit tests for critical functions

### Performance Benchmarks
- App startup: < 2 seconds
- Screen transitions: < 300ms
- API response handling: < 500ms
- Memory usage: < 100MB on average

### Accessibility
- Screen reader support
- High contrast mode
- Touch target size: 44px minimum
- Semantic HTML structure
