import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    SafeAreaView,
    Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInRight, Layout } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const TEAM_DUMMY_MEMBERS = [
    { id: '1', name: 'You', avatar: 'https://i.pravatar.cc/150?u=1', status: 'In Nets 🏏' },
    { id: '2', name: 'Dhoni', avatar: 'https://i.pravatar.cc/150?u=2', status: 'Ready ⚡' },
    { id: '3', name: 'Kohli', avatar: 'https://i.pravatar.cc/150?u=3', status: 'Resting 🛋️' },
    { id: '4', name: 'Rohit', avatar: 'https://i.pravatar.cc/150?u=4', status: 'At Gym 🏋️' },
    { id: '5', name: 'Bumrah', avatar: 'https://i.pravatar.cc/150?u=5', status: 'Bowling 💎' },
];

const TEAM_UPDATES = [
    {
        id: 'u1',
        type: 'MATCH_REPORT',
        title: 'Last Game Analysis',
        content: 'Dominant performance in the finals. Special mention to the bowling unit for maintaining the 6.2 economy.',
        author: 'Captain',
        timestamp: '1h ago',
        accent: '#3B82F6'
    },
    {
        id: 'u2',
        type: 'ANNOUNCEMENT',
        title: 'Strategy Session',
        content: 'Meeting at the pavilion tomorrow 5:00 PM. We need to discuss the new field placements.',
        author: 'Coach',
        timestamp: '4h ago',
        accent: '#F59E0B'
    },
    {
        id: 'u3',
        type: 'ACHIEVEMENT',
        title: 'New Milestone',
        content: 'Dhoni has reached 500 total runs this season! A huge pillar for our middle order.',
        author: 'System',
        timestamp: 'Yesterday',
        accent: '#10B981'
    }
];

const UpdateCard = ({ item, index }: { item: typeof TEAM_UPDATES[0], index: number }) => {
    return (
        <Animated.View
            entering={FadeInDown.delay(400 + index * 150).duration(800).springify()}
            style={styles.updateCard}
        >
            <View style={[styles.accentBar, { backgroundColor: item.accent }]} />
            <View style={styles.updateContent}>
                <View style={styles.updateHeader}>
                    <Text style={[styles.updateType, { color: item.accent }]}>{item.type.replace('_', ' ')}</Text>
                    <Text style={styles.updateTime}>{item.timestamp}</Text>
                </View>
                <Text style={styles.updateTitle}>{item.title}</Text>
                <Text style={styles.updateBody}>{item.content}</Text>
                <View style={styles.updateFooter}>
                    <View style={styles.authorBadge}>
                        <Text style={styles.authorName}>BY {item.author.toUpperCase()}</Text>
                    </View>
                    <View style={styles.updateActions}>
                        <TouchableOpacity style={styles.miniAction}>
                            <Ionicons name="heart-outline" size={16} color="#94A3B8" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.miniAction}>
                            <Ionicons name="chatbubble-outline" size={14} color="#94A3B8" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Animated.View>
    );
};

export const DugoutScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* HERO IDENTITY */}
            <LinearGradient
                colors={['#1E1B4B', '#020617']}
                style={styles.hero}
            >
                <SafeAreaView>
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.heroLabel}>TEAM COMMUNITY</Text>
                            <Text style={styles.heroTitle}>The Dugout 🏟️</Text>
                        </View>
                        <TouchableOpacity style={styles.notificationBtn}>
                            <Ionicons name="notifications-outline" size={24} color="white" />
                            <View style={styles.badge} />
                        </TouchableOpacity>
                    </View>

                    {/* TEAM STATUS BAR */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.statusList}
                    >
                        {TEAM_DUMMY_MEMBERS.map((member, index) => (
                            <Animated.View
                                key={member.id}
                                entering={FadeInRight.delay(index * 100).duration(600)}
                                style={styles.statusItem}
                            >
                                <View style={styles.statusAvatarWrapper}>
                                    <Image source={{ uri: member.avatar }} style={styles.statusAvatar} />
                                    <View style={styles.onlineDot} />
                                </View>
                                <Text style={styles.statusName} numberOfLines={1}>{member.name}</Text>
                                <View style={styles.statusBubble}>
                                    <Text style={styles.statusText}>{member.status}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </ScrollView>
                </SafeAreaView>
            </LinearGradient>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* RECENT ACTIVITY LABEL */}
                <View style={styles.sectionHeader}>
                    <Ionicons name="flash" size={16} color="#F59E0B" />
                    <Text style={styles.sectionTitle}>LATEST SQUAD ACTIVITY</Text>
                </View>

                {/* ACTIVITY FEED */}
                <View style={styles.feed}>
                    {TEAM_UPDATES.map((item, index) => (
                        <UpdateCard key={item.id} item={item} index={index} />
                    ))}
                </View>

                {/* TEAM GALLERY PREVIEW */}
                <View style={styles.sectionHeader}>
                    <Ionicons name="images" size={16} color="#3B82F6" />
                    <Text style={styles.sectionTitle}>SQUAD HIGHLIGHTS</Text>
                </View>

                <View style={styles.galleryGrid}>
                    <View style={styles.galleryMain}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800' }}
                            style={styles.galleryImg}
                        />
                        <BlurView intensity={20} tint="dark" style={styles.galleryOverlay}>
                            <Text style={styles.galleryLabel}>FINALS NIGHT</Text>
                        </BlurView>
                    </View>
                    <View style={styles.gallerySide}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400' }}
                            style={[styles.galleryImg, { marginBottom: 10, height: 95 }]}
                        />
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=400' }}
                            style={[styles.galleryImg, { height: 95 }]}
                        />
                    </View>
                </View>

            </ScrollView>

            {/* TEAM TALK FAB */}
            <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
                <MaterialCommunityIcons name="message-text-outline" size={28} color="white" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
    hero: {
        paddingBottom: 25,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingTop: Platform.OS === 'ios' ? 10 : 20,
        marginBottom: 25,
    },
    heroLabel: {
        color: '#6366F1',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
    },
    heroTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
        marginTop: 4,
    },
    notificationBtn: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    badge: {
        position: 'absolute',
        top: 14,
        right: 14,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
        borderWidth: 2,
        borderColor: '#1E1B4B',
    },
    statusList: {
        paddingHorizontal: 25,
    },
    statusItem: {
        alignItems: 'center',
        marginRight: 20,
        width: 70,
    },
    statusAvatarWrapper: {
        position: 'relative',
        marginBottom: 8,
    },
    statusAvatar: {
        width: 60,
        height: 60,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: '#6366F1',
    },
    onlineDot: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#10B981',
        borderWidth: 3,
        borderColor: '#1E1B4B',
    },
    statusName: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '800',
    },
    statusBubble: {
        marginTop: 4,
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        color: '#94A3B8',
        fontSize: 8,
        fontWeight: '700',
    },
    scrollContent: {
        paddingHorizontal: 25,
        paddingTop: 30,
        paddingBottom: 130,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        color: '#94A3B8',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        marginLeft: 10,
    },
    feed: {
        marginBottom: 35,
    },
    updateCard: {
        backgroundColor: '#0F172A',
        borderRadius: 24,
        flexDirection: 'row',
        marginBottom: 15,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    },
    accentBar: {
        width: 6,
        height: '100%',
    },
    updateContent: {
        flex: 1,
        padding: 20,
    },
    updateHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    updateType: {
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    updateTime: {
        color: '#475569',
        fontSize: 10,
        fontWeight: '700',
    },
    updateTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 6,
    },
    updateBody: {
        color: '#94A3B8',
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 15,
    },
    updateFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    authorBadge: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    authorName: {
        color: '#64748B',
        fontSize: 9,
        fontWeight: '800',
    },
    updateActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniAction: {
        marginLeft: 15,
    },
    galleryGrid: {
        flexDirection: 'row',
        height: 200,
    },
    galleryMain: {
        flex: 2,
        marginRight: 10,
        borderRadius: 20,
        overflow: 'hidden',
    },
    gallerySide: {
        flex: 1,
    },
    galleryImg: {
        width: '100%',
        height: '100%',
        borderRadius: 16,
    },
    galleryOverlay: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    galleryLabel: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 1,
    },
    fab: {
        position: 'absolute',
        bottom: 110,
        right: 25,
        width: 64,
        height: 64,
        borderRadius: 22,
        backgroundColor: '#6366F1',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
    }
});
