import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import { useTheme } from '@/theme/ThemeContext';

const ANIMATIONS = {
  'cricket-loading': require('@/assets/animations/cricket-loading.json'),
  'empty-favorites': require('@/assets/animations/empty-favorites.json'),
  'empty-matches': require('@/assets/animations/empty-matches.json'),
} as const;

interface EmptyStateProps {
  title: string;
  description: string;
  animation: keyof typeof ANIMATIONS;
  size?: 'small' | 'medium' | 'large';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  animation,
  size = 'medium'
}) => {
  const { theme } = useTheme();

  const getAnimationSize = () => {
    switch (size) {
      case 'small': return 120;
      case 'medium': return 200;
      case 'large': return 280;
      default: return 200;
    }
  };

  return (
    <View style={styles.container}>
      <LottieView
        source={ANIMATIONS[animation]}
        autoPlay
        loop
        style={[
          styles.animation,
          {
            width: getAnimationSize(),
            height: getAnimationSize(),
          }
        ]}
      />
      <Text style={[styles.title, { color: theme.colors.text }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
        {description}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  animation: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
