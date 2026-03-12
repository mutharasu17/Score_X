import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, StatusBar } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    withSpring,
    withRepeat,
    withSequence,
    interpolate,
    Easing,
    runOnJS
} from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/navigation/AppNavigator';

const { width, height } = Dimensions.get('window');

type OnboardingScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Onboarding'>;

interface Props { navigation: OnboardingScreenNavigationProp; }

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
    const [systemText, setSystemText] = useState('FETCHING ASSETS...');

    // Animation Values
    const contentOpacity = useSharedValue(0);
    const logoScale = useSharedValue(0.9);

    // SPIRALING ENERGY (Single Line Rhythm)
    const energyTime = useSharedValue(0);
    const ribbonAlpha = useSharedValue(0);

    // Interaction values
    const translateX = useSharedValue(0);
    const sliderWidth = width * 0.7;
    const isComplete = useSharedValue(false);

    useEffect(() => {
        // Continuous Kinetic Loop
        energyTime.value = withRepeat(
            withTiming(1, { duration: 3500, easing: Easing.linear }),
            -1,
            false
        );

        ribbonAlpha.value = withTiming(1, { duration: 2000 });
        contentOpacity.value = withDelay(1200, withTiming(1, { duration: 1200 }));
        logoScale.value = withDelay(1200, withSpring(1));

        const texts = ['SYNCING KINETIC ENGINE...', 'MAPPING VECTOR TRAILS...', 'PERFORMANCE: OPTIMIZED', 'SYSTEM READY'];
        let i = 0;
        const interval = setInterval(() => {
            if (i < texts.length) {
                setSystemText(texts[i]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 1200);

        return () => clearInterval(interval);
    }, []);

    const handleComplete = () => navigation.replace('Login');

    const pan = Gesture.Pan()
        .onUpdate((event) => {
            if (isComplete.value) return;
            translateX.value = Math.max(0, Math.min(event.translationX, sliderWidth - 50));
        })
        .onEnd(() => {
            if (isComplete.value) return;
            if (translateX.value > (sliderWidth * 0.7)) {
                translateX.value = withSpring(sliderWidth - 50);
                isComplete.value = true;
                runOnJS(handleComplete)();
            } else {
                translateX.value = withSpring(0);
            }
        });



    const styles3D = {
        canvas: useAnimatedStyle(() => ({ opacity: contentOpacity.value })),
        logo: useAnimatedStyle(() => ({
            transform: [{ scale: logoScale.value }],
            opacity: interpolate(translateX.value, [0, sliderWidth], [1, 0])
        })),
        knob: useAnimatedStyle(() => ({ transform: [{ translateX: translateX.value }] })),
        sliderFill: useAnimatedStyle(() => ({
            width: translateX.value + 25,
            opacity: interpolate(translateX.value, [0, sliderWidth], [0.4, 1])
        }))
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

            {/* TITANIUM BLACK CRICKET THEME BACKGROUND */}
            <LinearGradient
                colors={['#000000', '#111827', '#1F2937']} // Black -> Dark Grey -> Cool Grey
                locations={[0, 0.5, 1]}
                style={StyleSheet.absoluteFill}
            />

            {/* FLOODLIGHT GLOWS (White/Silver) */}
            <View style={{
                position: 'absolute',
                top: -100,
                left: -100,
                width: 300,
                height: 300,
                borderRadius: 150,
                backgroundColor: 'rgba(255, 255, 255, 0.1)', // Silver Light
                transform: [{ scaleX: 2 }],
                opacity: 0.4,
                zIndex: -1
            }} />
            <View style={{
                position: 'absolute',
                top: -100,
                right: -100,
                width: 300,
                height: 300,
                borderRadius: 150,
                backgroundColor: 'rgba(255, 255, 255, 0.1)', // Silver Light
                transform: [{ scaleX: 2 }],
                opacity: 0.4,
                zIndex: -1
            }} />

            {/* REALISTIC PITCH OVERLAY (Monochrome) */}
            <View style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: -2 // Behind everything
            }}>
                {/* 30 Yard Circle (Dashed) */}
                <View style={{
                    position: 'absolute',
                    width: 500,
                    height: 500, // Circular
                    borderRadius: 250,
                    borderWidth: 1.5,
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderStyle: 'dashed',
                    top: '20%' // Shifted slightly down like perspective
                }} />

                {/* The Pitch Strip */}
                <View style={{
                    width: 140,
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)', // Subtle Light Path
                    borderLeftWidth: 1,
                    borderRightWidth: 1,
                    borderColor: 'rgba(255,255,255,0.05)'
                }}>
                    {/* Bowling Crease (Top) */}
                    <View style={{ position: 'absolute', top: '15%', width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)' }} />
                    {/* Popping Crease (Top) */}
                    <View style={{ position: 'absolute', top: '18%', width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)' }} />

                    {/* Bowling Crease (Bottom) */}
                    <View style={{ position: 'absolute', bottom: '15%', width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)' }} />
                    {/* Popping Crease (Bottom) */}
                    <View style={{ position: 'absolute', bottom: '18%', width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)' }} />
                </View>
            </View>

            {/* NEW SCENE: DIGITAL SCANNER */}
            <View style={styles.artCore}>
                <View style={styles.scannerContainer}>
                    {/* The Object being scanned: Custom QR Code */}
                    {/* The Pulse Core */}
                    {/* Background: Cricket Field Ovals (Metallic) */}
                    {[...Array(3)].map((_, i) => (
                        <Animated.View
                            key={`field-${i}`}
                            style={[
                                styles.energyRing,
                                {
                                    width: 220 + (i * 50),
                                    height: 180 + (i * 40), // Oval shape (Wide)
                                    opacity: 0.15 - (i * 0.04),
                                    borderColor: '#9CA3AF', // Cool Grey / Silver
                                    borderWidth: 2,
                                    borderStyle: i === 1 ? 'dashed' : 'solid'
                                },
                                useAnimatedStyle(() => ({
                                    transform: [{
                                        scale: withRepeat(
                                            withSequence(
                                                withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
                                                withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.quad) })
                                            ), -1, true
                                        )
                                    }]
                                }))
                            ]}
                        />
                    ))}

                    {/* The Object being scanned: Sports Animation (Remote) */}
                    <View style={styles.lottieContainer}>
                        <LottieView
                            source={{ uri: 'https://assets-v2.lottiefiles.com/a/6833e052-b059-11ee-97c6-6f3f47fa38f8/efsGAnS0Bc.lottie' }}
                            autoPlay
                            loop
                            style={styles.lottie}
                        />
                    </View>
                </View>
            </View>

            <Animated.View style={[styles.branding, styles3D.logo]}>
                <Text style={styles.heroTitle}>SCORE<Text style={styles.highlight}>X</Text></Text>
                <Text style={styles.heroSubtitle}>PRECISION MOTION DYNAMICS</Text>
            </Animated.View>

            <Animated.View style={[styles.interactionArea, styles3D.canvas]}>
                <Text style={styles.hudText}>{systemText}</Text>

                {/* REFINED SLIDER MATCHING IMAGE */}
                <View style={[styles.sliderTrack, { width: sliderWidth }]}>
                    <View style={styles.innerTrackLine} />
                    <Animated.View style={[styles.sliderProgress, styles3D.sliderFill]} />

                    <GestureDetector gesture={pan}>
                        <Animated.View style={[styles.sliderKnob, styles3D.knob]}>
                            <View style={styles.knobCore} />
                        </Animated.View>
                    </GestureDetector>
                </View>

                <Text style={styles.instructionText}>DRIVE TO INITIALIZE</Text>
            </Animated.View>

            <View style={styles.footer}>
                <Text style={styles.versionId}>V 12.0.0 // TITANIUM_MATTE_GREY</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#E5E7EB' }, // Lighter matte grey
    artCore: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: -50 },

    // ENERGY RING STYLES (New Background Animation)
    energyRing: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#3B82F6', // Blue
        borderRadius: 100, // Circular
        zIndex: 0
    },

    scannerContainer: {
        width: 300,
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent', // Removed White Background
        // Removed shadows/elevation to blend in
    },

    // Adjusted container to sit on top of rings
    lottieContainer: {
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10 // Above rings
    },
    lottie: {
        width: '100%',
        height: '100%',
    },

    branding: { alignItems: 'center', marginBottom: 50 },
    heroTitle: { fontSize: 48, fontWeight: '900', color: '#FFFFFF', letterSpacing: 12 }, // White Text for Dark Bg
    highlight: { color: '#34D399' }, // Emerald Highlight
    heroSubtitle: { color: '#D1FAE5', fontSize: 10, letterSpacing: 6, marginTop: 8, fontFamily: 'Menlo' }, // Light Green Subtitle

    interactionArea: { alignItems: 'center', paddingBottom: 60 },
    hudText: {
        fontFamily: 'Menlo',
        color: '#2563EB',
        fontSize: 12,
        marginBottom: 24,
        letterSpacing: 4,
        fontWeight: '700'
    },

    // SLIDER STYLES (Refined)
    sliderTrack: {
        height: 80, // Taller pill
        borderRadius: 40, // Full rounded
        backgroundColor: 'rgba(229, 231, 235, 0.5)', // Extremely subtle grey
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)', // White highlight border
        justifyContent: 'center',
        overflow: 'visible' // Allow knob shadow
    },
    innerTrackLine: {
        position: 'absolute',
        width: '100%',
        height: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        zIndex: -1
    },
    sliderProgress: {
        position: 'absolute',
        height: '100%',
        backgroundColor: 'transparent', // No fill, just knob movement per image
        borderRadius: 40
    },
    sliderKnob: {
        width: 70, // Big knob
        height: 70,
        borderRadius: 35,
        backgroundColor: '#111827', // Dark Grey/Black
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
        marginLeft: 5
    },
    knobCore: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#FFF' // White dot
    },

    instructionText: {
        color: '#9CA3AF',
        fontSize: 10,
        letterSpacing: 4,
        marginTop: 24,
        fontFamily: 'Menlo',
        fontWeight: '600'
    },
    footer: { position: 'absolute', bottom: 30, width: '100%', alignItems: 'center' },
    versionId: { color: '#E5E7EB', fontSize: 8, fontFamily: 'Menlo' },
});
