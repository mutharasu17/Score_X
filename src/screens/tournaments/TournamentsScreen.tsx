import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ImageBackground,
    Dimensions,
    Platform,
    StatusBar as RNStatusBar,
    StatusBar,
    Image
} from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useNavigation } from '@react-navigation/native';
import Animated, {
    FadeInDown,
    FadeInRight,
    Layout,
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 54 : RNStatusBar.currentHeight || 0;

const MOCK_TOURNAMENTS = [
    {
        id: 't1',
        name: 'World Cricket Championship',
        organizer: 'ICB Global',
        status: 'Ongoing',
        teams: 16,
        slots: 12,
        prize: '$50,000',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop',
        chipColor: '#EF4444'
    },
    {
        id: 't2',
        name: 'Premier T20 Masters',
        organizer: 'ScoreX Elite',
        status: 'Upcoming',
        teams: 12,
        slots: 4,
        prize: '$25,000',
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=450&fit=crop',
        chipColor: '#F59E0B'
    },
    {
        id: 't3',
        name: 'Sunday Club Classic',
        organizer: 'Local Legends',
        status: 'Ongoing',
        teams: 8,
        slots: 8,
        prize: '$5,000',
        image: 'https://images.unsplash.com/photo-1562077772-3bd90403f7f0?w=800&h=450&fit=crop',
        chipColor: '#10B981'
    }
];

const LivePulse = () => {
    const opacity = useSharedValue(0.4);

    useEffect(() => {
        opacity.value = withRepeat(withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }), -1, true);
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value
    }));

    return (
        <Animated.View style={[styles.pulseDot, animatedStyle]} />
    );
};

const TournamentCard = ({ item, index }: { item: typeof MOCK_TOURNAMENTS[0], index: number }) => {
    return (
        <Animated.View
            entering={FadeInDown.delay(300 + index * 150).duration(800).springify()}
            style={styles.cardContainer}
        >
            <TouchableOpacity activeOpacity={0.9} style={styles.card}>
                <ImageBackground
                    source={{ uri: item.image }}
                    style={styles.imageBg}
                    imageStyle={{ borderRadius: 24 }}
                >
                    <LinearGradient
                        colors={['rgba(2, 6, 23, 0.1)', 'rgba(2, 6, 23, 0.4)', 'rgba(2, 6, 23, 0.95)']}
                        style={styles.gradient}
                    >
                        {/* Header Section */}
                        <View style={styles.cardTop}>
                            <BlurView intensity={20} tint="dark" style={styles.statusChip}>
                                {item.status === 'Ongoing' && <LivePulse />}
                                <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
                            </BlurView>
                            <TouchableOpacity style={styles.favoriteBtn}>
                                <Ionicons name="bookmark-outline" size={20} color="#FFF" />
                            </TouchableOpacity>
                        </View>

                        {/* Bottom Section */}
                        <View style={styles.cardBottom}>
                            <View style={styles.infoRow}>
                                <Text style={styles.organizerText}>{item.organizer} PRESENTS</Text>
                            </View>
                            <Text style={styles.tournamentTitle}>{item.name}</Text>

                            <View style={styles.statsBar}>
                                <View style={styles.statGroup}>
                                    <Text style={styles.statLabel}>TEAMS</Text>
                                    <Text style={styles.statVal}>{item.teams}</Text>
                                </View>
                                <View style={styles.statDivider} />
                                <View style={styles.statGroup}>
                                    <Text style={styles.statLabel}>SLOTS FILLED</Text>
                                    <View style={styles.slotRow}>
                                        <Text style={styles.statVal}>{item.slots}/{item.teams}</Text>
                                        <View style={styles.progressTrack}>
                                            <View style={[styles.progressFill, { width: `${(item.slots / item.teams) * 100}%` }]} />
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.statDivider} />
                                <View style={styles.statGroup}>
                                    <Text style={styles.statLabel}>PRIZE POOL</Text>
                                    <Text style={[styles.statVal, { color: '#F59E0B' }]}>{item.prize}</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </ImageBackground>
            </TouchableOpacity>
        </Animated.View>
    );
};

export const TournamentsScreen: React.FC = () => {
    const { theme } = useTheme();
    const navigation = useNavigation<any>();
    const [activeTab, setActiveTab] = useState('Ongoing');

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* 1. HERO SECTION */}
                <View style={styles.heroSection}>
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1000&q=80' }}
                        style={styles.heroBg}
                    >
                        <LinearGradient
                            colors={['rgba(2, 6, 23, 0.4)', 'rgba(2, 6, 23, 1)']}
                            style={styles.heroGradient}
                        >
                            <Animated.View entering={FadeInDown.duration(1000).springify()}>
                                <Text style={styles.heroTitle}>THE COLOSSEUM</Text>
                                <View style={styles.heroSubtitleRow}>
                                    <View style={styles.titleLine} />
                                    <Text style={styles.heroSubtitle}>GLORY AWAITS THE BRAVE</Text>
                                    <View style={styles.titleLine} />
                                </View>
                            </Animated.View>
                        </LinearGradient>
                    </ImageBackground>
                </View>

                {/* 2. FILTER TABS (GLASS MORPH) */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.filterSection}>
                    <BlurView intensity={15} tint="dark" style={styles.tabContainer}>
                        {['Ongoing', 'Upcoming', 'History'].map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                style={[styles.tab, activeTab === tab && styles.activeTab]}
                                onPress={() => setActiveTab(tab)}
                            >
                                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                                    {tab.toUpperCase()}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </BlurView>
                </Animated.View>

                {/* 3. TOURNAMENT LIST */}
                <View style={styles.listSection}>
                    {MOCK_TOURNAMENTS.map((item, index) => (
                        <TournamentCard key={item.id} item={item} index={index} />
                    ))}
                </View>

                {/* 4. PROFESSIONAL CTA */}
                <Animated.View entering={FadeInDown.delay(800)} style={styles.ctaContainer}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.ctaBtn}
                        onPress={() => navigation.navigate('HostTournament')}
                    >
                        <LinearGradient
                            colors={['#2563EB', '#1E40AF', '#1E3A8A']}
                            style={styles.ctaGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <View style={styles.ctaContent}>
                                <MaterialCommunityIcons name="trophy-variant-outline" size={32} color="#FFF" />
                                <View style={styles.ctaTextGroup}>
                                    <Text style={styles.ctaTitle}>LAUNCH YOUR LEAGUE</Text>
                                    <Text style={styles.ctaSubtitle}>Professional Grade Tournament Manager</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color="#FFF" />
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>

            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
    scrollContent: {
        paddingBottom: 110,
    },
    // HERO SECTION
    heroSection: {
        height: 280,
        width: '100%',
    },
    heroBg: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: STATUSBAR_HEIGHT,
    },
    heroTitle: {
        fontSize: 48,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
        textAlign: 'center',
    },
    heroSubtitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
    },
    titleLine: {
        width: 30,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginHorizontal: 12,
    },
    heroSubtitle: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '800',
        letterSpacing: 4,
    },
    // FILTER SECTION
    filterSection: {
        paddingHorizontal: 20,
        marginTop: -30,
        marginBottom: 25,
    },
    tabContainer: {
        flexDirection: 'row',
        height: 60,
        borderRadius: 20,
        overflow: 'hidden',
        padding: 6,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    tab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
    },
    activeTab: {
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    tabText: {
        color: '#64748B',
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    // LIST SECTION
    listSection: {
        paddingHorizontal: 20,
    },
    cardContainer: {
        marginBottom: 25,
    },
    card: {
        height: 240,
        borderRadius: 24,
        overflow: 'hidden',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
    },
    imageBg: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        flex: 1,
        padding: 24,
        justifyContent: 'space-between',
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    pulseDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
        marginRight: 8,
    },
    statusText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    favoriteBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardBottom: {
        marginTop: 'auto',
    },
    organizerText: {
        color: '#3B82F6',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 2,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    tournamentTitle: {
        color: '#FFFFFF',
        fontSize: 26,
        fontWeight: '900',
        marginTop: 4,
        marginBottom: 20,
    },
    statsBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.4)',
        padding: 15,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    statGroup: {
        flex: 1,
    },
    statLabel: {
        color: '#64748B',
        fontSize: 8,
        fontWeight: '800',
        marginBottom: 4,
    },
    statVal: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '900',
    },
    statDivider: {
        width: 1,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginHorizontal: 15,
    },
    slotRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressTrack: {
        flex: 1,
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        marginLeft: 10,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#2563EB',
        borderRadius: 2,
    },
    // CTA SECTION
    ctaContainer: {
        paddingHorizontal: 20,
        marginTop: 10,
    },
    ctaBtn: {
        borderRadius: 24,
        overflow: 'hidden',
        elevation: 12,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
    },
    ctaGradient: {
        padding: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    ctaContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    ctaTextGroup: {
        marginLeft: 18,
    },
    ctaTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    ctaSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        fontWeight: '600',
        marginTop: 4,
    }
});
