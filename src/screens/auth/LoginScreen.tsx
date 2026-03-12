import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    StatusBar,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuth } from '@/contexts/AuthContext';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    FadeInDown,
    interpolate,
} from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const { width, height } = Dimensions.get('window');

type AuthScreenNavigationProp = StackNavigationProp<any, 'Login'>;
type ViewState = 'PHONE' | 'OTP';

// 1. DYNAMIC "GLASS FLOW" BACKGROUND
const GlassFlowBackground = () => {
    const flow1 = useSharedValue(0);
    const flow2 = useSharedValue(0);
    const flow3 = useSharedValue(0);

    useEffect(() => {
        flow1.value = withRepeat(withTiming(1, { duration: 18000, easing: Easing.inOut(Easing.ease) }), -1, true);
        flow2.value = withRepeat(withTiming(1, { duration: 22000, easing: Easing.inOut(Easing.ease) }), -1, true);
        flow3.value = withRepeat(withTiming(1, { duration: 15000, easing: Easing.inOut(Easing.ease) }), -1, true);
    }, []);

    const flow1Style = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(flow1.value, [0, 1], [-width * 0.4, width * 0.4]) },
            { translateY: interpolate(flow1.value, [0, 1], [-height * 0.1, height * 0.2]) },
            { scale: interpolate(flow1.value, [0, 1], [1, 1.3]) }
        ],
    }));

    const flow2Style = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(flow2.value, [0, 1], [width * 0.3, -width * 0.5]) },
            { translateY: interpolate(flow2.value, [0, 1], [height * 0.2, -height * 0.2]) },
            { scale: interpolate(flow2.value, [0, 1], [1.2, 0.8]) }
        ],
    }));

    const flow3Style = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(flow3.value, [0, 1], [-width * 0.2, width * 0.2]) },
            { translateY: interpolate(flow3.value, [0, 1], [height * 0.4, height * 0.3]) },
            { scale: interpolate(flow3.value, [0, 1], [0.8, 1.2]) }
        ],
    }));

    return (
        <View style={styles.bgContainer}>
            <LinearGradient
                colors={['#020617', '#0F172A', '#020617']}
                style={StyleSheet.absoluteFill}
            />
            {/* Liquid Flow Layers */}
            <Animated.View style={[styles.flowOrb, styles.orb1, flow1Style]} />
            <Animated.View style={[styles.flowOrb, styles.orb2, flow2Style]} />
            <Animated.View style={[styles.flowOrb, styles.orb3, flow3Style]} />

            <View style={styles.scanlines} />
        </View>
    );
};

// 2. PRECISION INSTRUMENT LOGO
const PrecisionLogo = () => {
    const rotation = useSharedValue(0);
    const scale = useSharedValue(1);

    useEffect(() => {
        rotation.value = withRepeat(withTiming(360, { duration: 30000, easing: Easing.linear }), -1, false);
        scale.value = withRepeat(withTiming(1.05, { duration: 4000, easing: Easing.inOut(Easing.ease) }), -1, true);
    }, []);

    const ringStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));
    const coreStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

    return (
        <View style={styles.logoRoot}>
            <Animated.View style={[styles.outerRing, ringStyle]}>
                <View style={styles.ringNotch} />
                <View style={[styles.ringNotch, { transform: [{ rotate: '120deg' }] }]} />
                <View style={[styles.ringNotch, { transform: [{ rotate: '240deg' }] }]} />
            </Animated.View>
            <Animated.View style={[styles.logoCore, coreStyle]}>
                <LinearGradient colors={['#1E40AF', '#3B82F6']} style={styles.logoInner}>
                    <Text style={styles.logoX}>X</Text>
                </LinearGradient>
            </Animated.View>
            <View style={styles.brandBox}>
                <Text style={styles.brandText}>Score</Text>
                <Text style={[styles.brandText, { color: '#3B82F6' }]}>X</Text>
            </View>
        </View>
    );
};

export const LoginScreen: React.FC = () => {
    const navigation = useNavigation<AuthScreenNavigationProp>();
    const { signInWithPhone, verifyOTP, loading: authLoading, error: authError } = useAuth();
    const [viewState, setViewState] = useState<ViewState>('PHONE');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAction = async () => {
        if (viewState === 'PHONE') {
            if (phoneNumber.length < 10) return;
            setLoading(true);
            try { await signInWithPhone(phoneNumber); setViewState('OTP'); }
            catch (e) { console.error(e); }
            finally { setLoading(false); }
        } else {
            if (otpCode.length < 6) return;
            setLoading(true);
            try { await verifyOTP(otpCode, () => navigation.replace('MainTabs')); }
            catch (e) { console.error(e); }
            finally { setLoading(false); }
        }
    };

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.container}>
                <StatusBar barStyle="light-content" translucent />
                <GlassFlowBackground />

                <SafeAreaView style={{ flex: 1 }}>
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                        <View style={styles.content}>

                            <Animated.View entering={FadeInDown.duration(1000).springify()} style={styles.header}>
                                <PrecisionLogo />
                                <Text style={styles.tagline}>ADVANCED CRICKET ECOSYSTEM</Text>
                            </Animated.View>

                            <Animated.View entering={FadeInDown.delay(200).duration(800).springify()} style={styles.authContainer}>
                                <BlurView intensity={70} tint="dark" style={styles.glassCard}>
                                    <View style={styles.cardPadding}>
                                        <View style={styles.inputBox}>
                                            {viewState === 'PHONE' ? (
                                                <View style={styles.inputRow}>
                                                    <Text style={styles.prefix}>+91</Text>
                                                    <View style={styles.inputDivider} />
                                                    <TextInput
                                                        style={styles.textInput}
                                                        placeholder="Phone Number"
                                                        placeholderTextColor="rgba(255,255,255,0.2)"
                                                        keyboardType="number-pad"
                                                        value={phoneNumber}
                                                        onChangeText={setPhoneNumber}
                                                        maxLength={10}
                                                    />
                                                </View>
                                            ) : (
                                                <TextInput
                                                    style={[styles.textInput, styles.otpInput]}
                                                    placeholder="VERIFICATION CODE"
                                                    placeholderTextColor="rgba(255,255,255,0.2)"
                                                    keyboardType="number-pad"
                                                    value={otpCode}
                                                    onChangeText={setOtpCode}
                                                    maxLength={6}
                                                    autoFocus
                                                />
                                            )}
                                        </View>

                                        <TouchableOpacity
                                            style={[styles.actionButton, loading && styles.disabled]}
                                            onPress={handleAction}
                                            disabled={loading}
                                            activeOpacity={0.8}
                                        >
                                            <LinearGradient
                                                colors={['#2563EB', '#1E40AF']}
                                                style={styles.btnGradientFill}
                                            >
                                                <Text style={styles.btnText}>
                                                    {loading ? 'VERIFYING...' : (viewState === 'PHONE' ? 'GET OTP' : 'VERIFY OTP')}
                                                </Text>
                                            </LinearGradient>
                                        </TouchableOpacity>

                                        {(authError || authLoading) && <Text style={styles.statusText}>{authError || 'Authenticating...'}</Text>}
                                    </View>
                                </BlurView>
                            </Animated.View>

                            <View style={styles.footer}>
                                <View style={styles.divider}>
                                    <View style={styles.line} />
                                    <Text style={styles.dividerLabel}>SECURE GATEWAY</Text>
                                    <View style={styles.line} />
                                </View>
                                <View style={styles.socialGrid}>
                                    <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="google" size={18} color="#94A3B8" /></TouchableOpacity>
                                    <TouchableOpacity style={styles.socialBtn}><FontAwesome5 name="apple" size={22} color="#94A3B8" /></TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </View>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    content: { flex: 1, paddingHorizontal: 40, justifyContent: 'center' },

    // GLASS FLOW BACKGROUND
    bgContainer: { ...StyleSheet.absoluteFillObject },
    flowOrb: { position: 'absolute', opacity: 0.15 },
    orb1: { width: width * 1.0, height: width * 1.0, borderRadius: width * 0.5, top: height * 0.05, left: -width * 0.2, backgroundColor: '#3B82F6' },
    orb2: { width: width * 0.9, height: width * 0.9, borderRadius: width * 0.45, bottom: height * 0.1, right: -width * 0.2, backgroundColor: '#7C3AED' },
    orb3: { width: width * 0.7, height: width * 0.7, borderRadius: width * 0.35, top: height * 0.4, left: width * 0.4, backgroundColor: '#1D4ED8' },
    scanlines: { ...StyleSheet.absoluteFillObject, backgroundColor: 'transparent', opacity: 0.05, borderWidth: 0.5, borderColor: '#FFF' },
    proGrid: { ...StyleSheet.absoluteFillObject, opacity: 0.04 },
    proGridLine: { width: '100%', height: 1, backgroundColor: '#3B82F6' },

    // PRECISION LOGO
    header: { alignItems: 'center', marginBottom: 60 },
    logoRoot: { width: 140, height: 140, alignItems: 'center', justifyContent: 'center' },
    outerRing: { position: 'absolute', width: 130, height: 130, borderRadius: 65, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.4)', borderStyle: 'dotted' },
    ringNotch: { position: 'absolute', top: -5, left: '50%', width: 2, height: 10, backgroundColor: '#3B82F6' },
    logoCore: { width: 90, height: 90, borderRadius: 45, elevation: 20, shadowColor: '#2563EB', shadowRadius: 20, shadowOpacity: 0.5 },
    logoInner: { flex: 1, borderRadius: 45, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    logoX: { color: '#FFF', fontSize: 50, fontWeight: '900', fontStyle: 'italic' },
    brandBox: { flexDirection: 'row', marginTop: 30 },
    brandText: { color: '#FFF', fontSize: 48, fontWeight: '900', fontStyle: 'italic', letterSpacing: -2 },
    tagline: { color: '#475569', fontSize: 10, fontWeight: '800', letterSpacing: 4, marginTop: 10 },

    // GLASS CARD SECTION
    authContainer: { width: '100%', marginBottom: 30 },
    glassCard: { borderRadius: 32, overflow: 'hidden', backgroundColor: 'rgba(15, 23, 42, 0.4)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 15 },
    cardPadding: { padding: 32 },
    inputBox: { height: 60, borderRadius: 16, backgroundColor: 'rgba(15, 23, 42, 0.6)', paddingHorizontal: 20, justifyContent: 'center', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
    inputRow: { flexDirection: 'row', alignItems: 'center' },
    prefix: { color: '#FFF', fontSize: 20, fontWeight: '800' },
    inputDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 15 },
    textInput: { flex: 1, color: '#FFF', fontSize: 18, fontWeight: '600' },
    otpInput: { textAlign: 'center', letterSpacing: 4, fontWeight: '800' },

    // PROFESSIONAL BUTTON
    actionButton: { height: 64, borderRadius: 16, overflow: 'hidden', elevation: 8, shadowColor: '#2563EB', shadowRadius: 15, shadowOpacity: 0.4 },
    btnGradientFill: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    btnText: { color: '#FFF', fontSize: 16, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase' },
    disabled: { opacity: 0.6 },
    statusText: { color: '#EF4444', fontSize: 12, textAlign: 'center', marginTop: 15, fontWeight: '700' },

    // FOOTER
    footer: { alignItems: 'center' },
    divider: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 30 },
    line: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.04)' },
    dividerLabel: { color: '#334155', fontSize: 10, fontWeight: '900', paddingHorizontal: 16, letterSpacing: 3 },
    socialGrid: { flexDirection: 'row', gap: 24 },
    socialBtn: { width: 66, height: 66, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.02)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
});
