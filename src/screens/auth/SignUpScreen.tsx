import React, { useState } from 'react';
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
    ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuth } from '@/contexts/AuthContext';
import Animated, {
    FadeInDown,
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    interpolate,
    Easing
} from 'react-native-reanimated';

type AuthScreenNavigationProp = StackNavigationProp<any, 'SignUp'>;

export const SignUpScreen: React.FC = () => {
    const navigation = useNavigation<AuthScreenNavigationProp>();
    const { updateUserProfile } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Animation: Pulse for Background Circle
    const pulse = useSharedValue(1);

    React.useEffect(() => {
        pulse.value = withRepeat(
            withTiming(1.1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
            -1,
            true // reverse
        );
    }, []);

    const pulseStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulse.value }],
        opacity: interpolate(pulse.value, [1, 1.1], [0.3, 0.6])
    }));

    const handleSignUp = async () => {
        if (!name || !email) {
            alert('Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            // In this app, we usually do phone auth first, then update profile.
            // If they are here, we might want to update the profile after auth.
            console.log('Signing up with:', name, email);
            // navigation.replace('MainTabs'); 
            // Usually we'd go to Phone Login next or handle it here
            navigation.navigate('Login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <LinearGradient
                colors={['#0F172A', '#020617']}
                style={StyleSheet.absoluteFill}
            />

            {/* PITCH MARKINGS OVERLAY (ANIMATED) */}
            <View style={{ ...StyleSheet.absoluteFillObject, zIndex: -1 }}>
                <View style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <View style={{
                        width: 140,
                        height: '100%',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        borderLeftWidth: 1,
                        borderRightWidth: 1,
                        borderColor: 'rgba(255,255,255,0.05)'
                    }} />
                    {/* ANIMATED PULSING CIRCLE */}
                    <Animated.View style={[{
                        position: 'absolute',
                        width: 500,
                        height: 500,
                        borderRadius: 250,
                        borderWidth: 1.5,
                        borderColor: 'rgba(59, 130, 246, 0.2)', // Blue tint
                        borderStyle: 'dashed',
                        top: '20%'
                    }, pulseStyle]} />
                </View>
            </View>

            <SafeAreaView style={{ flex: 1 }}>

                {/* HEADER: LOGIN LINK */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.headerLink}>Login</Text>
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center' }}
                >
                    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>

                        {/* 3D LOGO PLACEHOLDER */}
                        <Animated.View entering={FadeInDown.delay(100).duration(800)} style={styles.logoContainer}>
                            <View style={styles.logoBase}>
                                <View style={styles.logoTop}>
                                    <Ionicons name="person-add" size={30} color="#60A5FA" />
                                </View>
                            </View>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.delay(200).duration(800)}>
                            <Text style={styles.title}>Sign up in ScoreX</Text>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.delay(400).duration(800)} style={styles.formContainer}>

                            {/* NAME INPUT */}
                            <Text style={styles.label}>Full Name</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your full name"
                                    placeholderTextColor="#64748B"
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>

                            {/* EMAIL INPUT */}
                            <Text style={styles.label}>Email</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your email"
                                    placeholderTextColor="#64748B"
                                    value={email}
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />
                            </View>

                            {/* PASSWORD INPUT */}
                            <Text style={styles.label}>Password</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Create a password"
                                    placeholderTextColor="#64748B"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                                <Ionicons name="eye-off-outline" size={20} color="#64748B" />
                            </View>

                            {/* SIGN UP BUTTON (GLOW) */}
                            <TouchableOpacity style={styles.signupBtn} onPress={handleSignUp} activeOpacity={0.8}>
                                <View style={styles.glowContainer}>
                                    <LinearGradient
                                        colors={['rgba(59, 130, 246, 0.5)', 'transparent']}
                                        style={styles.btnGlow}
                                    />
                                    <LinearGradient
                                        colors={['#3B82F6', '#2563EB']} // Blue unified theme
                                        style={styles.gradientBtn}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                    >
                                        <Text style={styles.signupText}>Continue</Text>
                                    </LinearGradient>
                                </View>
                            </TouchableOpacity>
                        </Animated.View>

                        {/* SOCIAL BUTTONS */}
                        <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.socialContainer}>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Ionicons name="logo-apple" size={20} color="#FFF" />
                                <Text style={styles.socialText}>Apple</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Ionicons name="logo-google" size={20} color="#FFF" />
                                <Text style={styles.socialText}>Google</Text>
                            </TouchableOpacity>
                        </Animated.View>

                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: 24,
        paddingTop: 10,
        zIndex: 10,
    },
    headerLink: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 20,
    },
    logoBase: {
        width: 70,
        height: 70,
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        borderRadius: 18,
        transform: [{ rotate: '45deg' }, { scaleX: 1.2 }],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)'
    },
    logoTop: {
        width: 50,
        height: 50,
        backgroundColor: '#1E293B',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#3B82F6',
        shadowOpacity: 0.5,
        shadowRadius: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 30,
    },
    label: {
        color: '#94A3B8',
        fontSize: 14,
        marginBottom: 8,
        marginLeft: 4,
    },
    formContainer: {
        width: '100%',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0F172A',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#1E293B',
        marginBottom: 20,
        paddingHorizontal: 16,
        height: 56,
    },
    input: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 16,
        height: '100%',
    },
    signupBtn: {
        width: '100%',
        height: 60,
        marginTop: 10,
        marginBottom: 30,
    },
    glowContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnGlow: {
        position: 'absolute',
        top: 10,
        width: '90%',
        height: '100%',
        borderRadius: 30,
        opacity: 0.8,
        transform: [{ scaleY: 1.2 }],
    },
    gradientBtn: {
        width: '100%',
        height: '100%',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },
    signupText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingBottom: 20,
    },
    socialBtn: {
        flex: 0.48,
        flexDirection: 'row',
        backgroundColor: '#1E293B',
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#334155'
    },
    socialText: {
        color: '#FFF',
        marginLeft: 10,
        fontWeight: '600'
    }
});
