import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { useTheme } from '@/theme/ThemeContext';

interface LoadingScreenProps {
  size?: 'small' | 'medium' | 'large';
  fullScreen?: boolean;
}

const { width, height } = Dimensions.get('window');

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  size = 'medium',
  fullScreen = false
}) => {
  const { theme } = useTheme();

  const getSize = () => {
    switch (size) {
      case 'small': return 60;
      case 'medium': return 120;
      case 'large': return 200;
      default: return 120;
    }
  };

  const containerStyle = fullScreen
    ? [styles.container, { backgroundColor: theme.colors.background }]
    : [styles.centerContainer, { paddingVertical: theme.spacing.lg }];

  return (
    <View style={containerStyle}>
      <LottieView
        source={require('@/assets/animations/cricket-loading.json')}
        autoPlay
        loop
        style={[
          styles.animation,
          {
            width: getSize(),
            height: getSize(),
          }
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width,
    height,
  },
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    alignSelf: 'center',
  },
});
