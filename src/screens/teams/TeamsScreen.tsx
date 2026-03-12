import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Dimensions,
    TextInput,
    Modal
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');

import { CaptainDashboard } from './CaptainDashboard';

type ViewState = 'HOME' | 'CREATE_MODAL' | 'JOIN_MODAL' | 'CAPTAIN_DASHBOARD';

export const TeamsScreen: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewState>('HOME');
    const [teamName, setTeamName] = useState('');

    const handleCreatePreview = () => {
        console.log('Generating preview for team:', teamName);
        // Future logic here
    };

    const renderHome = () => (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* TITANIUM BLACK CRICKET THEME BACKGROUND */}
            <LinearGradient
                colors={['#000000', '#111827', '#1F2937']} // Black -> Dark Grey -> Cool Grey
                style={StyleSheet.absoluteFill}
            />

            {/* PITCH MARKINGS OVERLAY */}
            <View style={{ ...StyleSheet.absoluteFillObject, zIndex: -1, opacity: 0.3 }}>
                <View style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {/* Pitch Strip */}
                    <View style={{
                        width: 140,
                        height: '100%',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        borderLeftWidth: 1,
                        borderRightWidth: 1,
                        borderColor: 'rgba(255,255,255,0.05)'
                    }} />
                    {/* Circle */}
                    <View style={{
                        position: 'absolute',
                        width: 500,
                        height: 500,
                        borderRadius: 250,
                        borderWidth: 1.5,
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderStyle: 'dashed',
                        top: '20%'
                    }} />
                </View>
            </View>

            <View style={styles.header}>
                <Text style={styles.headerTitle}>Team Hub</Text>
                <Text style={styles.headerSubtitle}>Manage your cricket journey</Text>
            </View>

            <View style={styles.content}>

                {/* CARD 1: ESTABLISH TEAM */}
                <View style={[styles.createCard, { backgroundColor: 'rgba(30, 30, 30, 0.8)' }]}>
                    <View style={styles.cardContent}>
                        <View style={styles.iconContainer}>
                            <LottieView
                                source={{ uri: 'https://assets-v2.lottiefiles.com/a/4ff9f046-117e-11ee-91cd-a7c320a7bee0/J1h8MbEUCJ.lottie' }} // NEW BOUNCING ANIMATION
                                autoPlay
                                loop
                                style={{ width: 140, height: 140 }}
                            />
                        </View>
                        <Text style={styles.cardTitle}>Establish Team</Text>
                        <Text style={styles.cardDesc}>Build your legacy from the ground up.</Text>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => setCurrentView('CREATE_MODAL')}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#2563EB', '#1D4ED8']}
                                style={styles.gradientBtn}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                <Text style={styles.btnText}>Create a Team</Text>
                                <Ionicons name="arrow-forward" size={20} color="#FFF" />
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* CARD 2: JOIN SQUAD */}
                <View style={styles.joinCard}>
                    <View style={[styles.cardContent, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.cardTitleSmall}>Join Existing Squad</Text>
                            <Text style={styles.cardDescSmall}>Have a team code?</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.joinBtn}
                            onPress={() => setCurrentView('JOIN_MODAL')}
                        >
                            <LinearGradient
                                colors={['#10B981', '#059669']}
                                style={styles.joinGradient}
                            >
                                <Text style={styles.joinBtnText}>Join Team</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </SafeAreaView>
    );

    const renderCreateModal = () => (
        <Modal
            animationType="slide"
            transparent={true}
            visible={currentView === 'CREATE_MODAL'}
            onRequestClose={() => setCurrentView('HOME')}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Name Your Team</Text>
                        <TouchableOpacity onPress={() => setCurrentView('HOME')} style={styles.closeIcon}>
                            <Ionicons name="close" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Chennai Super Kings"
                            placeholderTextColor="rgba(255,255,255,0.3)"
                            value={teamName}
                            onChangeText={setTeamName}
                            autoFocus
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.modalBtn}
                        onPress={() => {
                            // Temporary Navigation for Demo
                            setCurrentView('CAPTAIN_DASHBOARD');
                        }}
                    >
                        <LinearGradient
                            colors={['#2563EB', '#1D4ED8']}
                            style={styles.gradientBtn}
                        >
                            <Text style={styles.btnText}>Launch Admin Panel</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    const renderJoinModal = () => (
        <Modal
            animationType="fade"
            transparent={true}
            visible={currentView === 'JOIN_MODAL'}
            onRequestClose={() => setCurrentView('HOME')}
        >
            <View style={styles.modalContainer}>
                <View style={[styles.modalContent, { height: 300 }]}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Enter Team Code</Text>
                        <TouchableOpacity onPress={() => setCurrentView('HOME')} style={styles.closeIcon}>
                            <Ionicons name="close" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={[styles.input, { letterSpacing: 4, textAlign: 'center' }]}
                            placeholder="ABCD-1234"
                            placeholderTextColor="rgba(255,255,255,0.3)"
                            autoCapitalize="characters"
                        />
                    </View>

                    <TouchableOpacity style={styles.modalBtn}>
                        <LinearGradient
                            colors={['#10B981', '#059669']}
                            style={styles.gradientBtn}
                        >
                            <Text style={styles.btnText}>Connect to Squad</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    return (
        <View style={{ flex: 1, backgroundColor: '#121212' }}>
            {currentView === 'CAPTAIN_DASHBOARD' ? (
                <CaptainDashboard onBack={() => setCurrentView('HOME')} />
            ) : (
                <>
                    {renderHome()}
                    {renderCreateModal()}
                    {renderJoinModal()}
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#121212', // Removed to allow Gradient
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        marginBottom: 30,
        // backgroundColor: '#121212', // Removed
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFF',
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 4,
    },
    content: {
        paddingHorizontal: 20,
        flex: 1,
    },
    // CARD 1
    createCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 24,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    cardContent: {
        alignItems: 'center',
    },
    iconContainer: {
        width: '100%',
        height: 130,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 8,
    },
    cardDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        marginBottom: 24,
        textAlign: 'center',
    },
    actionButton: {
        width: '100%',
        shadowColor: '#2563EB',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    gradientBtn: {
        paddingVertical: 16,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 16,
        marginRight: 8,
    },
    // CARD 2
    joinCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#34D399',
    },
    cardTitleSmall: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
    },
    cardDescSmall: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 2,
    },
    joinBtn: {

    },
    joinGradient: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    joinBtnText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 14,
    },
    // MODALS
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#1C1C1E',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 30,
        height: '60%',
        width: '100%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    closeIcon: {
        padding: 5,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 15,
    },
    inputContainer: {
        marginBottom: 30,
    },
    input: {
        backgroundColor: '#2C2C2E',
        borderRadius: 16,
        padding: 20,
        fontSize: 18,
        color: '#FFF',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modalBtn: {
        width: '100%',
    }
});
