import React, { createContext, useContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { FirebaseService, UserProfile } from '@/services/FirebaseService';
import { ConfirmationResult, User, UserCredential } from 'firebase/auth';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isAuthenticated: boolean;
  confirmation: ConfirmationResult | null;
  signInWithPhone: (phoneNumber: string) => Promise<void>;
  verifyOTP: (otp: string, onSuccess?: () => void) => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  clearError: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing user session on app start
    const unsubscribe = FirebaseService.onAuthStateChanged(async (firebaseUser: User | null) => {
      setLoading(true);
      setError(null);

      try {
        if (firebaseUser) {
          const userProfile = await FirebaseService.getUserProfile(firebaseUser.uid);
          if (userProfile) {
            setUser(userProfile);
          } else {
            // Create profile if it doesn't exist
            const newProfile = await FirebaseService.createOrUpdateUserProfile(firebaseUser);
            setUser(newProfile);
          }
        } else {
          setUser(null);
          setConfirmation(null);
        }
      } catch (err) {
        console.error('Auth state error:', err);
        setError('Failed to load user session');
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithPhone = async (phoneNumber: string) => {
    setLoading(true);
    setError(null);

    try {
      // Format phone number with country code
      const formattedPhoneNumber = phoneNumber.startsWith('+')
        ? phoneNumber
        : `+91${phoneNumber}`;

      // For React Native, we need to handle reCAPTCHA differently
      // In a real app, you'd set up a reCAPTCHA container
      // For now, we'll use a mock implementation
      console.log('Sending OTP to:', formattedPhoneNumber);

      // In a real implementation, you would:
      // 1. Set up reCAPTCHA verifier
      // 2. Call FirebaseService.signInWithPhone
      // 3. Store the confirmation result

      // For demo purposes, we'll simulate the confirmation
      Alert.alert('OTP Sent', `A verification code has been sent to ${formattedPhoneNumber}`);

      // Mock confirmation for demo
      setConfirmation({
        confirm: (otp: string) => {
          return new Promise((resolve, reject) => {
            // Mock verification - in real app, this would call Firebase
            if (otp === '123456') {
              resolve({
                user: {
                  uid: 'demo-user-' + Date.now(),
                  phoneNumber: formattedPhoneNumber,
                  email: undefined,
                  displayName: 'ScoreX User',
                  photoURL: undefined,
                }
              });
            } else {
              reject(new Error('Invalid OTP'));
            }
          });
        }
      } as any);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send OTP';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (otp: string, onSuccess?: () => void) => {
    if (!confirmation) {
      setError('No phone verification in progress');
      throw new Error('No phone verification in progress');
    }

    // We clear errors but don't set global loading true (handled locally in the button)
    // to avoid triggering the global screen-blocker in AppNavigator.
    setError(null);

    try {
      console.log('Verifying OTP:', otp);

      // Verify OTP with Firebase
      const userCredential: UserCredential = await confirmation.confirm(otp);

      console.log('OTP verified successfully, creating user profile...');

      // Create or update user profile
      const userProfile = await FirebaseService.createOrUpdateUserProfile(userCredential.user);

      setUser(userProfile);
      setConfirmation(null);

      console.log('User authenticated successfully:', userProfile.uid);

      // Navigate directly without an intermediate alert or delay for an elite feel
      onSuccess?.();

    } catch (err) {
      console.error('OTP verification error:', err);
      const errorMessage = err instanceof Error ? err.message : 'Invalid OTP';
      setError(errorMessage);
      Alert.alert('Verification Failed', 'The OTP you entered is incorrect. Please try again.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    setError(null);

    try {
      await FirebaseService.signOutUser();
      setUser(null);
      setConfirmation(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign out';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      await FirebaseService.updateUserProfile(user.uid, updates);
      const updatedProfile = await FirebaseService.getUserProfile(user.uid);
      if (updatedProfile) {
        setUser(updatedProfile);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update profile';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: !!user,
    confirmation,
    signInWithPhone,
    verifyOTP,
    signOut,
    updateUserProfile,
    clearError,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
