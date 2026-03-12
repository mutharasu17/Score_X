# 📱 Firebase Phone Authentication Setup Guide

## 🎯 Overview

This guide will help you set up real Firebase Phone Authentication for the ScoreX cricket app. When users enter their phone number, they'll receive a real OTP via SMS, and their data will be stored in Firebase after successful verification.

## 🔧 Prerequisites

### 1. Firebase Project Setup
- ✅ Firebase project created
- ✅ Phone Authentication enabled
- ✅ Firestore Database created
- ✅ Firebase configuration added to app

### 2. Required Dependencies
```bash
npm install firebase @firebase/auth @firebase/firestore
```

## 📋 Step-by-Step Setup

### Step 1: Enable Phone Authentication in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `scorex-d8c80`
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Phone** authentication
5. Add your phone number for testing (optional)

### Step 2: Configure Firebase Settings

#### Firebase Console Settings:
1. **Project Settings** → **General**
2. Note your **Project ID** and **Web API Key**
3. Ensure **Firestore Database** is in test mode or has proper rules

#### App Configuration:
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

### Step 3: Update Firebase Phone Auth Configuration

#### For React Native (Expo):
The current implementation uses a mock system for demo purposes. To enable real phone auth:

1. **Install additional dependencies:**
```bash
npm install @react-native-firebase/app @react-native-firebase/auth
```

2. **Update FirebaseService.ts:**
```typescript
// Replace mock implementation with real Firebase auth
static async signInWithPhone(phoneNumber: string): Promise<ConfirmationResult> {
  const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
    'size': 'invisible',
    'callback': (response) => {
      console.log('reCAPTCHA solved:', response);
    }
  });
  
  return await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
}
```

### Step 4: Handle reCAPTCHA for React Native

React Native requires special handling for reCAPTCHA. Here's how to set it up:

#### Option 1: Use Firebase's built-in reCAPTCHA
```typescript
// In your LoginScreen component
useEffect(() => {
  // Set up reCAPTCHA verifier
  window.recaptchaVerifier = new RecaptchaVerifier('sign-in-button', {
    'size': 'invisible',
    'callback': (response) => {
      // reCAPTCHA solved
    }
  });
}, []);
```

#### Option 2: Use Expo's built-in solution
```typescript
// For Expo, you can use the invisible reCAPTCHA
const recaptchaVerifier = new RecaptchaVerifier(auth, 'invisible', {
  size: 'invisible',
});
```

### Step 5: Test Phone Authentication

#### Demo Mode (Current Implementation):
- **Phone Number**: Any 10-digit number
- **OTP Code**: `123456`
- **Result**: Mock user created in Firestore

#### Production Mode:
- **Phone Number**: Real phone number with country code
- **OTP Code**: Real 6-digit code sent via SMS
- **Result**: Real Firebase user created

## 🔍 Current Implementation Flow

### 1. User Enters Phone Number
```
User: 9876543210
App: Formats to +919876543210
App: Calls signInWithPhone()
```

### 2. OTP Generation & Sending
```
Firebase: Generates 6-digit OTP
Firebase: Sends OTP via SMS
App: Shows OTP input screen
```

### 3. OTP Verification
```
User: Enters 123456 (demo) or real OTP
App: Calls verifyOTP()
Firebase: Verifies OTP
App: Creates user profile in Firestore
```

### 4. User Data Storage
```
Firestore: Creates user document
Collection: users
Document ID: Firebase UID
Data: Phone, name, favorites, timestamps
```

## 📊 Firestore Data Structure

### Users Collection
```json
{
  "users": {
    "firebase-uid-123": {
      "uid": "firebase-uid-123",
      "phoneNumber": "+919876543210",
      "displayName": "ScoreX User",
      "email": null,
      "photoURL": null,
      "favoriteTeams": [],
      "favoritePlayers": [],
      "createdAt": "2024-01-28T18:00:00Z",
      "lastLoginAt": "2024-01-28T18:00:00Z"
    }
  }
}
```

### Teams Collection
```json
{
  "teams": {
    "team-id-456": {
      "name": "ScoreX Warriors",
      "ownerId": "firebase-uid-123",
      "squad": ["firebase-uid-123", "firebase-uid-789"],
      "isActive": true,
      "createdAt": "2024-01-28T18:00:00Z",
      "updatedAt": "2024-01-28T18:00:00Z"
    }
  }
}
```

## 🚀 Production Deployment Steps

### 1. Firebase Security Rules
```javascript
// Firestore Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Teams: owners can manage their teams
    match /teams/{teamId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        request.auth.uid == resource.data.ownerId;
    }
  }
}
```

### 2. Environment Variables
Create `.env` file:
```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

### 3. Error Handling
```typescript
// Enhanced error handling in AuthContext
const handlePhoneAuthError = (error: any) => {
  switch (error.code) {
    case 'auth/too-many-requests':
      setError('Too many requests. Please try again later.');
      break;
    case 'auth/invalid-phone-number':
      setError('Invalid phone number format.');
      break;
    case 'auth/quota-exceeded':
      setError('SMS quota exceeded. Please try again later.');
      break;
    default:
      setError('Authentication failed. Please try again.');
  }
};
```

## 🧪 Testing Scenarios

### 1. Successful Registration
- **Input**: Valid phone number
- **Expected**: OTP sent, user created after verification

### 2. Invalid Phone Number
- **Input**: Invalid format
- **Expected**: Error message, no OTP sent

### 3. Wrong OTP
- **Input**: Incorrect 6-digit code
- **Expected**: Error message, user not created

### 4. Existing User Login
- **Input**: Previously registered phone
- **Expected**: OTP sent, user logged in after verification

### 5. Network Error
- **Input**: No internet connection
- **Expected**: Error message, graceful handling

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. "reCAPTCHA not ready" Error
**Cause**: reCAPTCHA not properly initialized
**Solution**: Ensure reCAPTCHA container exists and is properly configured

#### 2. "Invalid phone number" Error
**Cause**: Phone number format incorrect
**Solution**: Ensure proper country code formatting (+91 for India)

#### 3. "SMS quota exceeded" Error
**Cause**: Too many SMS requests
**Solution**: Implement rate limiting or upgrade Firebase plan

#### 4. "auth/invalid-app-credential" Error
**Cause**: Firebase configuration incorrect
**Solution**: Verify Firebase config keys

### Debug Mode
Enable debug logging:
```typescript
// In FirebaseService.ts
if (__DEV__) {
  console.log('Firebase Auth Debug Mode');
  // Add detailed logging for auth operations
}
```

## 📈 Performance Optimization

### 1. Caching Strategy
```typescript
// Cache user profile locally
const cacheUserProfile = async (user: UserProfile) => {
  try {
    await AsyncStorage.setItem('userProfile', JSON.stringify(user));
  } catch (error) {
    console.error('Cache error:', error);
  }
};
```

### 2. Offline Support
```typescript
// Enable offline persistence
await enableNetwork({
  database: {
    offline: true,
  }
});
```

### 3. Rate Limiting
```typescript
// Implement client-side rate limiting
const lastOTPSent = useRef<number>(0);
const OTP_COOLDOWN = 60000; // 1 minute

const canSendOTP = () => {
  const now = Date.now();
  return now - lastOTPSent.current > OTP_COOLDOWN;
};
```

## 🔒 Security Best Practices

### 1. Input Validation
```typescript
const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone);
};
```

### 2. OTP Expiration
```typescript
// Set OTP expiration time (default: 10 minutes)
const OTP_EXPIRATION = 10 * 60 * 1000; // 10 minutes
```

### 3. Session Management
```typescript
// Implement proper session timeout
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours
```

## 📱 User Experience Enhancements

### 1. Auto-format Phone Number
```typescript
const formatPhoneNumber = (input: string): string => {
  // Remove all non-digit characters
  const cleaned = input.replace(/\D/g, '');
  
  // Add country code if missing
  if (cleaned.length === 10 && !input.startsWith('+')) {
    return `+91${cleaned}`;
  }
  
  return input;
};
```

### 2. OTP Auto-Read (Android)
```typescript
// Use react-native-sms-retriever for auto-OTP reading
import { SmsRetriever } from 'react-native-sms-retriever';

const setupAutoOTP = () => {
  SmsRetriever.startSmsRetriever();
};
```

### 3. Resend OTP Timer
```typescript
const [resendTimer, setResendTimer] = useState(0);

const startResendTimer = () => {
  setResendTimer(60);
  const interval = setInterval(() => {
    setResendTimer((prev) => {
      if (prev <= 1) {
        clearInterval(interval);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);
};
```

## 🎯 Next Steps

### Immediate Actions:
1. ✅ Test demo mode with OTP `123456`
2. ✅ Verify user data storage in Firestore
3. ✅ Test error handling scenarios

### Production Setup:
1. 🔄 Configure real Firebase Phone Auth
2. 🔄 Set up reCAPTCHA for React Native
3. 🔄 Implement proper error handling
4. 🔄 Add security rules to Firestore

### Advanced Features:
1. 📋 Auto-OTP reading (Android)
2. 📋 Multi-language support
3. 📋 Analytics integration
4. 📋 Push notifications

---

**Note**: The current implementation uses a demo mode for testing. To enable real phone authentication, follow the production setup steps above. The demo mode uses OTP `123456` for any phone number.
