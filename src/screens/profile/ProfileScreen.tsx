import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
    Switch,
    Platform,
    StatusBar as RNStatusBar,
    StatusBar,
    Alert,
    ActivityIndicator
} from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../../../firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import Animated, {
    FadeInDown,
    FadeInUp,
    FadeInLeft,
    FadeOutUp,
    Layout,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    interpolate,
    Extrapolate,
    useAnimatedScrollHandler
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight || 0;

export const ProfileScreen: React.FC = () => {
    const { theme, isDark, toggleTheme } = useTheme();
    const scrollY = useSharedValue(0);

    // Dynamic Data State
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isPinVisible, setIsPinVisible] = useState(false);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    // 1. Database Integration
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const user = auth.currentUser;
                if (!user) return;

                const userDocRef = doc(db, 'users', user.uid);
                const userSnap = await getDoc(userDocRef);

                if (userSnap.exists()) {
                    setUserData(userSnap.data());
                } else {
                    const dummyData = {
                        name: "Mutharasu K",
                        stats: { matches: "142", runs: "3.2k", wickets: "84" },
                        transferPin: "882-991",
                        role: "Batsman | All-rounder",
                        level: "42",
                        teamId: null // User starts without a team
                    };
                    await setDoc(userDocRef, dummyData);
                    setUserData(dummyData);
                }
            } catch (error) {
                console.error("Firebase Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    // 2. Animations
    const headerScale = useAnimatedStyle(() => {
        const scale = interpolate(scrollY.value, [-100, 0], [1.2, 1], Extrapolate.CLAMP);
        return { transform: [{ scale }] };
    });

    const MenuItem = ({ icon, title, subtitle, showArrow = true, color = theme.colors.text, delay = 0 }: any) => (
        <Animated.View entering={FadeInLeft.delay(delay).springify().damping(12)}>
            <TouchableOpacity
                activeOpacity={0.7}
                style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}
            >
                <View style={[styles.iconBox, { backgroundColor: isDark ? '#1E2937' : '#F3F4F6' }]}>
                    <Ionicons name={icon} size={22} color="#2563EB" />
                </View>
                <View style={styles.menuText}>
                    <Text style={[styles.menuTitle, { color }]}>{title}</Text>
                    {subtitle && <Text style={[styles.menuSubtitle, { color: theme.colors.textSecondary }]}>{subtitle}</Text>}
                </View>
                {showArrow && (
                    <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
                )}
            </TouchableOpacity>
        </Animated.View>
    );

    if (loading) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <Animated.ScrollView
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 150 }}
            >
                {/* --- 1. PREMIUM ROYAL BLUE HEADER --- */}
                <Animated.View style={headerScale}>
                    <LinearGradient
                        colors={['#2563EB', '#60A5FA']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.headerBanner}
                    >
                        <View style={styles.headerTopRow}>
                            <TouchableOpacity style={styles.settingsBtn}>
                                <Ionicons name="settings-outline" size={24} color="#FFF" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.profileMainRow}>
                            <View style={styles.avatarWrapper}>
                                <Image
                                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
                                    style={styles.avatar}
                                />
                                <TouchableOpacity style={styles.editBadge}>
                                    <Ionicons name="pencil" size={12} color="#FFF" />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.nameSection}>
                                <Text style={styles.userName}>{userData?.name || "Mutharasu K"}</Text>
                                <View style={styles.proBadge}>
                                    <Ionicons name="flash" size={10} color="#FFD700" />
                                    <Text style={styles.badgeText}>PRO PLAYER - LVL {userData?.level || "42"}</Text>
                                </View>
                            </View>
                        </View>

                        {/* STATS ROW (Inside blue card) */}
                        <View style={styles.statsRow}>
                            {[
                                { label: 'Matches', value: userData?.stats?.matches || '142' },
                                { label: 'Runs', value: userData?.stats?.runs || '3.2k' },
                                { label: 'Wickets', value: userData?.stats?.wickets || '84' },
                            ].map((stat, i) => (
                                <View key={i} style={styles.statSquare}>
                                    <Text style={styles.statValue}>{stat.value}</Text>
                                    <Text style={styles.statLabel}>{stat.label}</Text>
                                </View>
                            ))}
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* --- 2. WHITE BOTTOM SHEET --- */}
                <View style={[styles.bottomSheet, { backgroundColor: isDark ? theme.colors.background : '#FFF' }]}>

                    {/* KINETIC PIN CARD WITH EXIT LOGIC */}
                    {!userData?.teamId ? (
                        <Animated.View
                            entering={FadeInUp.delay(300)}
                            exiting={FadeOutUp.duration(500)}
                            layout={Layout.springify()}
                            style={styles.pinCard}
                        >
                            <View style={styles.pinHeader}>
                                <View>
                                    <Text style={styles.pinLabel}>Team Transfer Code</Text>
                                    <Text style={styles.pinSubLabel}>Verify with your leader</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.copyBtn}
                                    onPress={() => {
                                        if (isPinVisible) {
                                            Alert.alert("Success", "Transfer PIN copied to clipboard!");
                                        } else {
                                            Alert.alert("Locked", "Please reveal the PIN first.");
                                        }
                                    }}
                                >
                                    <Ionicons name={isPinVisible ? "copy" : "lock-closed"} size={20} color="#FFD700" />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => setIsPinVisible(!isPinVisible)}
                                style={[
                                    styles.pinBox,
                                    isPinVisible ? styles.pinBoxVisible : styles.pinBoxHidden
                                ]}
                            >
                                {!isPinVisible ? (
                                    <Animated.View entering={FadeInDown} style={styles.revealHint}>
                                        <Ionicons name="eye-outline" size={18} color="rgba(255,255,255,0.6)" />
                                        <Text style={styles.revealText}>TAP TO REVEAL UNIQUE CODE</Text>
                                    </Animated.View>
                                ) : (
                                    <Animated.View entering={FadeInUp.springify()}>
                                        <Text style={styles.pinText}>PIN: {userData?.transferPin || "882-991"}</Text>
                                    </Animated.View>
                                )}
                            </TouchableOpacity>
                        </Animated.View>
                    ) : (
                        <Animated.View
                            entering={FadeInUp.springify()}
                            style={[styles.successBadge, { backgroundColor: isDark ? '#065F46' : '#D1FAE5' }]}
                        >
                            <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                            <View style={styles.successTextContainer}>
                                <Text style={[styles.successTitle, { color: isDark ? '#D1FAE5' : '#065F46' }]}>TEAM VERIFIED</Text>
                                <Text style={[styles.successSubtitle, { color: isDark ? 'rgba(209, 250, 229, 0.7)' : 'rgba(6, 95, 70, 0.7)' }]}>You are now an active team member</Text>
                            </View>
                        </Animated.View>
                    )}
                    <View style={styles.menuContainer}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>PERFORMANCE ARCHIVE</Text>
                        <MenuItem icon="ribbon-outline" title="Career Highlights" subtitle="Your Man of the Match history" delay={400} />
                        <MenuItem icon="stats-chart-outline" title="Detailed Analytics" subtitle="Wagon wheels & strike rates" delay={500} />
                        <MenuItem icon="shield-outline" title="Achievements" subtitle="Special badges & certificates" delay={600} />
                    </View>

                    {/* SETTINGS */}
                    <View style={styles.menuContainer}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>APP SETTINGS</Text>
                        <Animated.View entering={FadeInLeft.delay(700)}>
                            <View style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}>
                                <View style={[styles.iconBox, { backgroundColor: isDark ? '#1E2937' : '#F3F4F6' }]}>
                                    <Ionicons name="moon-outline" size={22} color="#2563EB" />
                                </View>
                                <View style={styles.menuText}>
                                    <Text style={[styles.menuTitle, { color: theme.colors.text }]}>Dark Mode Vision</Text>
                                </View>
                                <Switch
                                    value={isDark}
                                    onValueChange={toggleTheme}
                                    trackColor={{ false: '#767577', true: '#2563EB' }}
                                    thumbColor={isDark ? '#FFF' : '#f4f3f4'}
                                />
                            </View>
                        </Animated.View>
                        <MenuItem icon="notifications-outline" title="Notifications" subtitle="Match alerts & community news" delay={800} />
                    </View>

                    {/* LOGOUT */}
                    <Animated.View entering={FadeInUp.delay(1000)} style={styles.logoutSection}>
                        <TouchableOpacity style={[styles.logoutBtn, { borderColor: theme.colors.error }]}>
                            <Ionicons name="log-out-outline" size={20} color={theme.colors.error} />
                            <Text style={[styles.logoutText, { color: theme.colors.error }]}>LOGOUT ACCOUNT</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </View>
            </Animated.ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    headerBanner: {
        paddingTop: STATUSBAR_HEIGHT + 20,
        paddingBottom: 60,
        paddingHorizontal: 25,
        borderBottomLeftRadius: 45,
        borderBottomRightRadius: 45,
    },
    headerTopRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginBottom: 10,
    },
    settingsBtn: {
        padding: 5,
    },
    profileMainRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        position: 'relative',
    },
    avatar: {
        width: 85,
        height: 85,
        borderRadius: 42.5,
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#2563EB',
        width: 26,
        height: 26,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    nameSection: {
        marginLeft: 20,
    },
    userName: {
        color: '#FFF',
        fontSize: 26,
        fontWeight: '900',
    },
    proBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        marginTop: 8,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
        marginLeft: 5,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 35,
    },
    statSquare: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.15)',
        marginHorizontal: 10,
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    statValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '900',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
        fontWeight: '700',
        marginTop: 2,
    },
    bottomSheet: {
        marginTop: -30,
        borderTopLeftRadius: 35,
        borderTopRightRadius: 35,
        paddingTop: 30,
        paddingHorizontal: 25,
        minHeight: height * 0.5,
    },
    pinCard: {
        backgroundColor: '#0F172A', // Dark Navy
        borderRadius: 25,
        padding: 20,
        borderWidth: 1,
        borderColor: '#FFD700', // Gold
        marginBottom: 30,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    pinHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pinLabel: {
        color: '#FFD700',
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    pinSubLabel: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 11,
        fontWeight: '500',
        marginTop: 2,
    },
    copyBtn: {
        backgroundColor: 'rgba(255,215,0,0.1)',
        padding: 10,
        borderRadius: 12,
    },
    pinBox: {
        marginTop: 15,
        paddingVertical: 18,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        justifyContent: 'center',
    },
    pinBoxHidden: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,215,0,0.1)',
        borderStyle: 'dashed',
    },
    pinBoxVisible: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderColor: 'rgba(255,215,0,0.3)',
    },
    revealHint: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    revealText: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 11,
        fontWeight: '900',
        marginLeft: 10,
        letterSpacing: 1.5,
    },
    pinText: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 3,
        textShadowColor: 'rgba(255,215,0,0.3)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    menuContainer: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginBottom: 15,
        marginLeft: 5,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
    },
    iconBox: {
        width: 46,
        height: 46,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuText: {
        flex: 1,
        marginLeft: 15,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '700',
    },
    menuSubtitle: {
        fontSize: 12,
        marginTop: 2,
        opacity: 0.6,
    },
    logoutSection: {
        marginTop: 10,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 25,
        borderWidth: 2,
        borderStyle: 'dashed',
    },
    logoutText: {
        fontSize: 14,
        fontWeight: '900',
        marginLeft: 10,
        letterSpacing: 1,
    },
    successBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 25,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: 'rgba(16, 185, 129, 0.2)',
    },
    successTextContainer: {
        marginLeft: 15,
    },
    successTitle: {
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
    successSubtitle: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    }
});
