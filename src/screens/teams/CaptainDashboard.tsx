import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    TextInput,
    Image,
    Dimensions,
    Clipboard,
    Alert,
    Platform,
    StatusBar
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInRight, Layout, ZoomIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// 1. MOCK DATA
const TEAM_DATA = {
    name: "Ettteee",
    code: "ET-99X",
    players: [
        { id: '1', name: 'You', role: 'Captain', avatar: 'https://i.pravatar.cc/150?u=1' },
        { id: '2', name: 'Dhoni', role: 'WK', avatar: 'https://i.pravatar.cc/150?u=2' },
    ]
};

interface CaptainDashboardProps {
    onBack?: () => void;
}

export const CaptainDashboard: React.FC<CaptainDashboardProps> = ({ onBack }) => {
    const [pin, setPin] = useState('');

    const copyToClipboard = () => {
        Clipboard.setString(TEAM_DATA.code);
        Alert.alert("Copied", "Team code copied to clipboard 📋");
    };

    const handleLogoEdit = () => {
        Alert.alert("Upload Logo", "Visual team identity manager coming soon. 🛡️");
    };

    const renderPlayer = ({ item, index }: { item: typeof TEAM_DATA.players[0], index: number }) => (
        <Animated.View
            entering={FadeInRight.delay(400 + index * 100).duration(600).springify()}
            layout={Layout.springify()}
            style={styles.playerCardWrapper}
        >
            <BlurView intensity={15} tint="dark" style={styles.playerRow}>
                <View style={styles.playerLeft}>
                    <View style={styles.avatarWrapper}>
                        <Image source={{ uri: item.avatar }} style={styles.avatar} />
                        {item.role === 'Captain' && (
                            <View style={styles.avatarBadge}>
                                <Ionicons name="star" size={10} color="#FFF" />
                            </View>
                        )}
                    </View>
                    <View style={styles.playerInfo}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={styles.playerName}>{item.name}</Text>
                            {item.role === 'Captain' && (
                                <View style={styles.captainBadge}>
                                    <Text style={styles.captainText}>CAPTAIN</Text>
                                </View>
                            )}
                        </View>
                        <Text style={styles.playerRole}>{item.role.toUpperCase()}</Text>
                    </View>
                </View>

                {item.role !== 'Captain' ? (
                    <TouchableOpacity style={styles.removeBtn} activeOpacity={0.7}>
                        <Ionicons name="close-circle" size={24} color="rgba(239, 68, 68, 0.6)" />
                    </TouchableOpacity>
                ) : (
                    <MaterialCommunityIcons name="security" size={20} color="rgba(96, 165, 250, 0.4)" />
                )}
            </BlurView>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* TOP NAVIGATION BAR */}
            <View style={styles.navBar}>
                <TouchableOpacity
                    onPress={onBack}
                    style={styles.backBtn}
                    activeOpacity={0.7}
                >
                    <Ionicons name="chevron-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.navTitle}>SQUAD MANAGEMENT</Text>
                <TouchableOpacity style={styles.settingsBtn}>
                    <Ionicons name="settings-outline" size={22} color="#FFF" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* 1. ELITE IDENTITY CARD */}
                <Animated.View entering={FadeInDown.duration(800).springify()} style={styles.identityContainer}>
                    <LinearGradient
                        colors={['#1E3A8A', '#1E40AF', '#111827']}
                        style={styles.identityCard}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.identityHeader}>
                            <View>
                                <Text style={styles.identityLabel}>MATCH SQUAD AUTHORITY</Text>
                                <Text style={styles.identityTeamName}>{TEAM_DATA.name}</Text>
                            </View>
                            <TouchableOpacity onPress={handleLogoEdit} style={styles.shieldContainer}>
                                <BlurView intensity={30} tint="light" style={styles.shieldGlass}>
                                    <Ionicons name="shield-checkmark" size={36} color="#60A5FA" />
                                    <View style={styles.shieldEdit}>
                                        <Ionicons name="pencil" size={10} color="#FFF" />
                                    </View>
                                </BlurView>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.codeSection}>
                            <TouchableOpacity onPress={copyToClipboard} activeOpacity={0.9} style={styles.codePill}>
                                <Text style={styles.codePillLabel}>TEAM CODE</Text>
                                <View style={styles.codeValueRow}>
                                    <Text style={styles.codePillValue}>{TEAM_DATA.code}</Text>
                                    <Ionicons name="copy-outline" size={18} color="#60A5FA" />
                                </View>
                            </TouchableOpacity>
                            <Text style={styles.codeHint}>Share this secure signature to recruit players.</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* 2. RECRUITMENT HUB */}
                <Animated.View entering={FadeInDown.delay(200).duration(800).springify()} style={styles.section}>
                    <View style={styles.sectionHeaderRow}>
                        <Ionicons name="person-add-outline" size={18} color="#3B82F6" />
                        <Text style={styles.sectionTitle}>RECRUITMENT HUB</Text>
                    </View>

                    <View style={styles.recruitmentBox}>
                        <View style={styles.pinWrapper}>
                            <Ionicons name="keypad" size={20} color="#64748B" style={styles.pinIcon} />
                            <TextInput
                                style={styles.pinInput}
                                placeholder="ENTER PLAYER PIN"
                                placeholderTextColor="#475569"
                                value={pin}
                                onChangeText={setPin}
                                keyboardType="numeric"
                                maxLength={6}
                            />
                        </View>
                        <TouchableOpacity style={styles.recruitBtn} activeOpacity={0.8}>
                            <LinearGradient
                                colors={['#2563EB', '#1D4ED8']}
                                style={styles.recruitGradient}
                            >
                                <Text style={styles.recruitBtnText}>RECRUIT</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* 3. ACTIVE ROSTER */}
                <Animated.View entering={FadeInDown.delay(400).duration(800).springify()} style={styles.section}>
                    <View style={styles.sectionHeaderRow}>
                        <Ionicons name="list-outline" size={18} color="#3B82F6" />
                        <Text style={styles.sectionTitle}>ACTIVE ROSTER ({TEAM_DATA.players.length}/11)</Text>
                        <TouchableOpacity style={styles.manageShortcut}>
                            <Text style={styles.manageText}>MANAGE</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={TEAM_DATA.players}
                        keyExtractor={item => item.id}
                        renderItem={({ item, index }) => renderPlayer({ item, index })}
                        scrollEnabled={false}
                        contentContainerStyle={styles.rosterList}
                    />
                </Animated.View>

            </ScrollView>
        </View>
    );
};

// Help with auto-imports or scrollview 
import { ScrollView } from 'react-native-gesture-handler';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
    navBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 20,
        backgroundColor: '#020617',
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    navTitle: {
        color: '#94A3B8',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
    },
    settingsBtn: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 120,
    },
    // IDENTITY CARD
    identityContainer: {
        marginBottom: 35,
    },
    identityCard: {
        borderRadius: 32,
        overflow: 'hidden',
        padding: 28,
        elevation: 15,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    identityHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 25,
    },
    identityLabel: {
        color: '#60A5FA',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginBottom: 6,
    },
    identityTeamName: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: -1,
    },
    shieldContainer: {
        borderRadius: 22,
        overflow: 'hidden',
    },
    shieldGlass: {
        width: 70,
        height: 70,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    shieldEdit: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        backgroundColor: '#2563EB',
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#1E40AF',
    },
    codeSection: {
        alignItems: 'center',
    },
    codePill: {
        width: '100%',
        backgroundColor: 'rgba(2, 6, 23, 0.4)',
        borderRadius: 20,
        paddingVertical: 18,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
    },
    codePillLabel: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1,
    },
    codeValueRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    codePillValue: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: 3,
        marginRight: 12,
    },
    codeHint: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 11,
        fontWeight: '600',
        marginTop: 15,
        letterSpacing: 0.3,
    },
    // SECTIONS
    section: {
        marginBottom: 35,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    sectionTitle: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginLeft: 10,
        flex: 1,
    },
    manageShortcut: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
    },
    manageText: {
        color: '#60A5FA',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1,
    },
    // RECRUITMENT
    recruitmentBox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    pinWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 18,
        height: 64,
        paddingHorizontal: 20,
        marginRight: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    pinIcon: {
        marginRight: 15,
    },
    pinInput: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 2,
    },
    recruitBtn: {
        height: 64,
        borderRadius: 18,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#2563EB',
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    recruitGradient: {
        flex: 1,
        paddingHorizontal: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    recruitBtnText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 1,
    },
    // ROSTER
    rosterList: {
        marginTop: 5,
    },
    playerCardWrapper: {
        marginBottom: 12,
    },
    playerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.04)',
        overflow: 'hidden',
    },
    playerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        position: 'relative',
        marginRight: 18,
    },
    avatar: {
        width: 54,
        height: 54,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.1)',
        backgroundColor: '#1E293B',
    },
    avatarBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#F59E0B',
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#0F172A',
    },
    playerInfo: {},
    playerName: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
        marginRight: 10,
    },
    captainBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderWidth: 0.5,
        borderColor: 'rgba(245, 158, 11, 0.3)',
    },
    captainText: {
        color: '#F59E0B',
        fontSize: 8,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    playerRole: {
        color: '#475569',
        fontSize: 10,
        fontWeight: '800',
        marginTop: 6,
        letterSpacing: 1,
    },
    removeBtn: {
        padding: 6,
    }
});
