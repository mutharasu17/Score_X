import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Dimensions,
    Platform,
    StatusBar,
    SafeAreaView,
    KeyboardAvoidingView
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme/ThemeContext';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface HostTournamentScreenProps {
    navigation: any;
}

export const HostTournamentScreen: React.FC<HostTournamentScreenProps> = ({ navigation }) => {
    const { theme } = useTheme();
    const [name, setName] = useState('');
    const [teams, setTeams] = useState('');
    const [prize, setPrize] = useState('');

    const handleCreate = () => {
        // Logic to create tournament
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <LinearGradient
                colors={['#1E3A8A', '#020617']}
                style={StyleSheet.absoluteFill}
            />

            <SafeAreaView style={{ flex: 1 }}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.backBtn}
                        >
                            <Ionicons name="chevron-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>LAUNCH LEAGUE</Text>
                        <View style={{ width: 44 }} />
                    </View>

                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Animated.View entering={FadeInDown.duration(800).springify()}>
                            <View style={styles.iconCircle}>
                                <MaterialCommunityIcons name="trophy-award" size={40} color="#F59E0B" />
                            </View>
                            <Text style={styles.mainTitle}>Create Your Legacy</Text>
                            <Text style={styles.mainSubtitle}>Set the rules, invite teams, and start scoring.</Text>
                        </Animated.View>

                        {/* Form */}
                        <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.form}>
                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>TOURNAMENT NAME</Text>
                                <BlurView intensity={10} tint="light" style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="e.g. Summer Slam 2024"
                                        placeholderTextColor="rgba(255,255,255,0.3)"
                                        value={name}
                                        onChangeText={setName}
                                    />
                                </BlurView>
                            </View>

                            <View style={styles.row}>
                                <View style={[styles.inputGroup, { flex: 1, marginRight: 15 }]}>
                                    <Text style={styles.inputLabel}>TEAM COUNT</Text>
                                    <BlurView intensity={10} tint="light" style={styles.inputWrapper}>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="12"
                                            placeholderTextColor="rgba(255,255,255,0.3)"
                                            keyboardType="numeric"
                                            value={teams}
                                            onChangeText={setTeams}
                                        />
                                    </BlurView>
                                </View>
                                <View style={[styles.inputGroup, { flex: 1 }]}>
                                    <Text style={styles.inputLabel}>PRIZE POOL</Text>
                                    <BlurView intensity={10} tint="light" style={styles.inputWrapper}>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="$5,000"
                                            placeholderTextColor="rgba(255,255,255,0.3)"
                                            value={prize}
                                            onChangeText={setPrize}
                                        />
                                    </BlurView>
                                </View>
                            </View>

                            <TouchableOpacity
                                style={styles.createBtn}
                                activeOpacity={0.8}
                                onPress={handleCreate}
                            >
                                <LinearGradient
                                    colors={['#2563EB', '#1E40AF']}
                                    style={styles.btnGradient}
                                >
                                    <Text style={styles.btnText}>INITIALIZE TOURNAMENT</Text>
                                    <Ionicons name="rocket-outline" size={20} color="#FFF" style={{ marginLeft: 10 }} />
                                </LinearGradient>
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
        backgroundColor: '#020617',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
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
    headerTitle: {
        color: '#94A3B8',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
    },
    scrollContent: {
        paddingHorizontal: 30,
        paddingTop: 40,
        paddingBottom: 40,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(245, 158, 11, 0.2)',
    },
    mainTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: 10,
    },
    mainSubtitle: {
        color: '#64748B',
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 40,
    },
    form: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 25,
    },
    inputLabel: {
        color: '#3B82F6',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginBottom: 10,
    },
    inputWrapper: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    input: {
        height: 56,
        paddingHorizontal: 20,
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
    },
    createBtn: {
        marginTop: 20,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#2563EB',
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    btnGradient: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 1,
    }
});
