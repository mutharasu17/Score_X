import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
  onAuthStateChanged,
  signOut,
  User,
  Auth,
  Persistence
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore, doc, getDoc, setDoc, updateDoc, serverTimestamp, Firestore } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  phoneNumber: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  favoriteTeams: string[];
  favoritePlayers: string[];
  createdAt: any;
  lastLoginAt: any;
}

const firebaseConfig = {
  apiKey: "AIzaSyBQZ0swpjHackQhgIwV5KqTkkus9zYeZVM",
  authDomain: "scorex-d8c80.firebaseapp.com",
  projectId: "scorex-d8c80",
  storageBucket: "scorex-d8c80.firebasestorage.app",
  messagingSenderId: "964452720330",
  appId: "1:964452720330:web:4b8730f15c9eae8a95de33",
  measurementId: "G-E9C4BNJP6Y"
};

// 1. Initialize App (Safe Check)
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// 2. Initialize Auth with Persistence (Required for React Native)
let auth: Auth;
try {
  // We use initializeAuth here instead of getAuth to ensure persistence is set correctly
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage) as Persistence
  });
} catch (e) {
  // If already initialized (can happen during hot reloads), use getAuth
  auth = getAuth(app);
}

// 3. Initialize Database
const db: Firestore = getFirestore(app);

export const FirebaseService = {
  auth,
  db,

  onAuthStateChanged: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },

  getUserProfile: async (uid: string): Promise<UserProfile | null> => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data() as UserProfile;
      }
      return null;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }
  },

  createOrUpdateUserProfile: async (user: User): Promise<UserProfile> => {
    const userRef = doc(db, 'users', user.uid);
    const profile: UserProfile = {
      uid: user.uid,
      phoneNumber: user.phoneNumber || '',
      displayName: user.displayName || 'ScoreX User',
      email: user.email || undefined,
      photoURL: user.photoURL || undefined,
      favoriteTeams: [],
      favoritePlayers: [],
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    };

    try {
      await setDoc(userRef, profile, { merge: true });
      return profile;
    } catch (error) {
      console.error('Error creating user profile:', error);
      return profile; // Return the profile anyway for local state
    }
  },

  updateUserProfile: async (uid: string, updates: Partial<UserProfile>): Promise<void> => {
    try {
      const userRef = doc(db, 'users', uid);
      await updateDoc(userRef, {
        ...updates,
        lastLoginAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  },

  signOutUser: async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  },
};

export { auth, db };