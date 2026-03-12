# 🔥 Firebase Backend Setup for ScoreX

## 📋 Overview

ScoreX now includes a comprehensive Firebase backend integration for user authentication, data storage, and real-time features.

## 🏗️ Architecture

### Firebase Services Used
- **Authentication**: Phone-based OTP authentication
- **Firestore**: User profiles, teams, match scores, favorites
- **Storage**: (Future) User avatars and team logos

### Key Components

#### 1. FirebaseService (`src/services/FirebaseService.ts`)
- **Purpose**: Centralized Firebase operations
- **Features**: User management, team operations, match scores, favorites
- **Methods**: 
  - `signInWithPhone()` - Phone authentication
  - `createUserProfile()` - User profile creation
  - `createTeam()` - Team management
  - `saveMatchScore()` - Match score storage

#### 2. AuthContext (`src/contexts/AuthContext.tsx`)
- **Purpose**: Global authentication state management
- **Features**: User session, loading states, auth methods
- **Hook**: `useAuth()` for accessing auth state

#### 3. Firebase Configuration
- **Config**: `firebaseConfig.js` - Firebase project settings
- **Collections**:
  - `users` - User profiles and preferences
  - `teams` - Team creation and management
  - `matchScores` - Live match scoring
  - `favorites` - User favorites (embedded in user docs)

## 🚀 Quick Start

### 1. Firebase Project Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable **Authentication** → **Phone** sign-in method
3. Create **Firestore Database** (Start in test mode)
4. Get your project configuration keys

### 2. Update Configuration

Update `firebaseConfig.js` with your project details:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Install Dependencies

```bash
npm install firebase @firebase/auth @firebase/firestore
```

### 4. Run the App

```bash
npx expo start
```

## 🔐 Authentication Flow

### Demo Mode (Current)
- **Phone Number**: Any 10-digit number
- **OTP Code**: `123456`
- **User Creation**: Automatic profile creation in Firestore

### Production Setup
1. Configure Firebase Phone Auth
2. Set up reCAPTCHA verifier
3. Replace demo logic with real Firebase auth

## 📊 Data Models

### User Profile
```typescript
interface UserProfile {
  uid: string;
  phoneNumber: string;
  displayName?: string;
  favoriteTeams: string[];
  favoritePlayers: string[];
  createdAt: Date;
  lastLoginAt: Date;
}
```

### Team
```typescript
interface Team {
  id: string;
  name: string;
  ownerId: string;
  squad: string[];
  createdAt: Date;
  isActive: boolean;
}
```

### Match Score
```typescript
interface MatchScore {
  id: string;
  matchId: string;
  team1Score: number;
  team1Wickets: number;
  team1Overs: number;
  team2Score: number;
  team2Wickets: number;
  team2Overs: number;
  status: 'live' | 'finished' | 'upcoming';
}
```

## 🎯 Features Implemented

### ✅ Completed
- [x] Firebase configuration
- [x] User authentication (demo mode)
- [x] User profile management
- [x] Team creation and management
- [x] Match score storage
- [x] Favorites system
- [x] Auth context with React hooks

### 🚧 In Progress
- [ ] Real Firebase phone authentication
- [ ] Real-time match updates
- [ ] Team collaboration features
- [ ] Match scoring interface

### 📋 Planned
- [ ] User avatars (Firebase Storage)
- [ ] Team logos (Firebase Storage)
- [ ] Push notifications
- [ ] Offline support
- [ ] Data synchronization

## 🔧 Usage Examples

### Authentication
```typescript
import { useAuth } from '@/contexts/AuthContext';

const { signIn, signOut, user, isAuthenticated } = useAuth();

// Sign in user
await signIn('9876543210');

// Sign out user
await signOut();

// Check authentication status
if (isAuthenticated) {
  console.log('User is authenticated:', user.displayName);
}
```

### Team Management
```typescript
import { FirebaseService } from '@/services/FirebaseService';

// Create a team
const teamId = await FirebaseService.createTeam({
  name: 'ScoreX Warriors',
  ownerId: user.uid,
  squad: [],
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

// Get user teams
const teams = await FirebaseService.getUserTeams(user.uid);
```

### Match Scores
```typescript
// Save match score
await FirebaseService.saveMatchScore({
  matchId: 'match-123',
  team1Score: 245,
  team1Wickets: 4,
  team1Overs: 35.2,
  team2Score: 180,
  team2Wickets: 3,
  team2Overs: 28.4,
  status: 'live'
});
```

## 🔒 Security Considerations

### Current Implementation
- Demo mode with mock authentication
- Firestore rules in test mode
- No data validation

### Production Recommendations
1. **Firestore Security Rules**: Implement proper read/write rules
2. **Data Validation**: Add input validation on all operations
3. **Error Handling**: Comprehensive error handling and logging
4. **Rate Limiting**: Implement API rate limiting
5. **User Permissions**: Role-based access control

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Configuration Error**
   - Verify all config keys are correct
   - Check Firebase project settings

2. **Authentication Not Working**
   - Ensure Phone Auth is enabled in Firebase Console
   - Check reCAPTCHA configuration

3. **Firestore Permission Denied**
   - Update Firestore security rules
   - Check user authentication status

4. **TypeScript Errors**
   - Ensure all Firebase types are imported
   - Check interface definitions

### Debug Mode
Enable debug logging in development:
```javascript
// In firebaseConfig.js
if (__DEV__) {
  console.log('Firebase Debug Mode Enabled');
}
```

## 📈 Performance Optimization

### Current Optimizations
- Lazy loading of Firebase services
- Efficient data fetching with TanStack Query
- Minimal re-renders with React Context

### Future Improvements
- Implement offline support
- Add data caching strategies
- Optimize Firestore queries
- Use Firebase Performance Monitoring

## 🤝 Contributing

When adding new Firebase features:

1. Update TypeScript interfaces
2. Add error handling
3. Include loading states
4. Write unit tests
5. Update documentation

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Firebase](https://rnfirebase.io/)
- [Firestore Data Modeling](https://firebase.google.com/docs/firestore/data-model)
- [Firebase Security Rules](https://firebase.google.com/docs/firestore/security/get-started)

---

**Note**: This is a demo implementation. For production use, replace all demo/mock functionality with actual Firebase operations and implement proper security measures.
