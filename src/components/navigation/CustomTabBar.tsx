import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
    useAnimatedStyle,
    withSpring,
    useSharedValue,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width - 40;
const TAB_WIDTH = TAB_BAR_WIDTH / 5;

export const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
    const { theme, isDark } = useTheme();

    // Indicator Position
    const translateX = useSharedValue(state.index * TAB_WIDTH);

    useEffect(() => {
        translateX.value = withSpring(state.index * TAB_WIDTH, {
            damping: 15,
            stiffness: 100,
        });
    }, [state.index]);

    const indicatorStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const iconNameMap: Record<string, { focused: keyof typeof Ionicons.glyphMap; outline: keyof typeof Ionicons.glyphMap }> = {
        Home: { focused: 'home', outline: 'home-outline' },
        Tournaments: { focused: 'trophy', outline: 'trophy-outline' },
        Teams: { focused: 'people', outline: 'people-outline' },
        Dugout: { focused: 'newspaper', outline: 'newspaper-outline' },
        Profile: { focused: 'settings', outline: 'settings-outline' },
    };

    const labelMap: Record<string, string> = {
        Home: 'CRICKET',
        Tournaments: 'TOURNEY',
        Teams: 'TEAMS',
        Dugout: 'DUGOUT',
        Profile: 'ME',
    };

    return (
        <View style={styles.outerContainer}>
            <View style={[
                styles.container,
                {
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                }
            ]}>
                <BlurView
                    intensity={isDark ? 40 : 60}
                    tint={isDark ? "dark" : "light"}
                    style={StyleSheet.absoluteFill}
                />

                {/* Glass Flow Indicator */}
                <Animated.View style={[styles.indicatorContainer, { width: TAB_WIDTH }, indicatorStyle]}>
                    <LinearGradient
                        colors={['rgba(37, 99, 235, 0.25)', 'rgba(37, 99, 235, 0.05)']}
                        style={styles.indicator}
                    />
                    <View style={[styles.topLine, { backgroundColor: '#2563EB' }]} />
                </Animated.View>

                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    const icons = iconNameMap[route.name] || { focused: 'help', outline: 'help-outline' };
                    const label = labelMap[route.name] || route.name;

                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={onPress}
                            style={styles.tabItem}
                            activeOpacity={0.7}
                        >
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={isFocused ? icons.focused : icons.outline}
                                    size={22}
                                    color={isFocused ? '#2563EB' : theme.colors.textSecondary}
                                />
                                {isFocused && (
                                    <View style={[styles.activeDot, { backgroundColor: '#2563EB' }]} />
                                )}
                            </View>
                            <Text style={[
                                styles.label,
                                {
                                    color: isFocused ? '#2563EB' : theme.colors.textSecondary,
                                    fontWeight: isFocused ? '800' : '600'
                                }
                            ]}>
                                {label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        position: 'absolute',
        bottom: 30,
        width: width,
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    container: {
        flexDirection: 'row',
        width: TAB_BAR_WIDTH,
        height: 75,
        borderRadius: 35,
        borderWidth: 1,
        overflow: 'hidden',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
    },
    indicatorContainer: {
        position: 'absolute',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    indicator: {
        width: '80%',
        height: '70%',
        borderRadius: 20,
    },
    topLine: {
        position: 'absolute',
        top: 0,
        width: 25,
        height: 4,
        borderBottomLeftRadius: 4,
        borderBottomRightRadius: 4,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        position: 'absolute',
        bottom: -8,
    },
    label: {
        fontSize: 9,
        letterSpacing: 0.5,
    },
});