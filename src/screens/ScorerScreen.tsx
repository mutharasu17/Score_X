import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Dimensions,
    StatusBar,
    ActivityIndicator,
    Platform,
    StatusBar as RNStatusBar
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { db } from '../../firebaseConfig';
import { doc, updateDoc, onSnapshot, increment } from 'firebase/firestore';
import { useTheme } from '@/theme/ThemeContext';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight || 0;

interface ScorerRouteParams {
    matchId: string;
}

export const ScorerScreen: React.FC = () => {
    const { theme } = useTheme();
    const route = useRoute();
    const navigation = useNavigation();
    const { matchId } = route.params as ScorerRouteParams;

    // State
    const [matchData, setMatchData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    // Animation
    const scoreScale = useSharedValue(1);

    // 1. LISTEN TO MATCH DATA
    useEffect(() => {
        if (!matchId) return;
        const matchRef = doc(db, 'matches', matchId);

        const unsubscribe = onSnapshot(matchRef, (docSnap) => {
            if (docSnap.exists()) {
                setMatchData(docSnap.data());
            } else {
                Alert.alert("Error", "Match not found");
                navigation.goBack();
            }
            setLoading(false);
        }, (err) => {
            console.error("Scorer Snapshot Error:", err);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [matchId]);

    // HELPERS
    const getCurrentStrikerIndex = (batsmen: any[]) => {
        // Simple logic: Find batsman with '*' or just the first one who is not out (logic depends on your data)
        // For this task, assuming the first batsman in list is striker
        // In a real app, you'd manage 'isStriker' flags in the array
        const idx = batsmen.findIndex(b => b.name.includes('*'));
        return idx !== -1 ? idx : 0;
    };

    const calculateOvers = (balls: number) => {
        const overs = Math.floor(balls / 6);
        const remainingBalls = balls % 6;
        return `${overs}.${remainingBalls}`;
    };

    // 2. CORE LOGIC: UPDATE BALL
    const handleBallUpdate = async (runs: number, type: 'RUN' | 'EXTRA' | 'WICKET', extraType?: 'WD' | 'NB') => {
        if (processing || !matchData) return;
        setProcessing(true);

        // Animate Score
        scoreScale.value = withSpring(1.2, {}, () => {
            scoreScale.value = withSpring(1);
        });

        try {
            const matchRef = doc(db, 'matches', matchId);
            const currentScore = matchData.score || { run: 0, balls: 0, wickets: 0 };
            const currentBatsmen = [...(matchData.batsmen || [])];

            let scoreUpdate: any = {};

            // A. UPDATE SCORE & BALLS
            // Note: Schema in MatchDetail uses 'run' (singular), 'wickets', 'overs'
            // We need to track 'balls' to calculate overs correctly. 
            // If 'score.balls' doesn't exist, we fallback to parsing 'overs'.

            let totalBalls = currentScore.balls || 0;
            if (!currentScore.balls && currentScore.overs) {
                const parts = currentScore.overs.toString().split('.');
                totalBalls = (parseInt(parts[0]) * 6) + (parseInt(parts[1] || '0'));
            }

            let isLegalBall = true;
            let runToAdd = runs;

            if (type === 'EXTRA') {
                runToAdd = 1 + runs; // Extra usually gives 1 run + runs scored (if any)
                if (extraType === 'WD' || extraType === 'NB') {
                    isLegalBall = false; // WD/NB don't count as legal balls
                }
            }

            // Calculations
            const newTotalRuns = (Number(currentScore.run) || 0) + runToAdd;
            const newBalls = isLegalBall ? totalBalls + 1 : totalBalls;
            const newOvers = calculateOvers(newBalls);
            const newWickets = type === 'WICKET' ? (Number(currentScore.wickets) || 0) + 1 : (Number(currentScore.wickets) || 0);

            scoreUpdate = {
                'score.run': newTotalRuns,
                'score.balls': newBalls,
                'score.overs': newOvers, // Update string for MatchDetail
                'score.wickets': newWickets
            };

            // B. UPDATE BATSMAN STATS
            if (currentBatsmen.length > 0) {
                const strikerIdx = getCurrentStrikerIndex(currentBatsmen);
                const striker = { ...currentBatsmen[strikerIdx] };

                // Only update striker stats if it's not a Wide (usually wides don't count to batter)
                if (extraType !== 'WD') {
                    striker.runs = (Number(striker.runs) || 0) + runs;
                    if (isLegalBall) {
                        striker.balls = (Number(striker.balls) || 0) + 1;
                    }
                    if (runs === 4) striker.fours = (Number(striker.fours) || 0) + 1;
                    if (runs === 6) striker.sixes = (Number(striker.sixes) || 0) + 1;

                    // Recalculate SR
                    if (striker.balls > 0) {
                        striker.sr = ((striker.runs / striker.balls) * 100).toFixed(1);
                    }
                }

                if (type === 'WICKET') {
                    // Mark as out (logic depends on schema, here removing '*' or separate field)
                    // keeping it simple
                    // striker.name = striker.name.replace('*', '') + ' (out)';
                }

                currentBatsmen[strikerIdx] = striker;
                scoreUpdate['batsmen'] = currentBatsmen;
            }

            // EXECUTE FIRESTORE UPDATE
            await updateDoc(matchRef, scoreUpdate);

        } catch (error) {
            console.error("Update Ball Error:", error);
            Alert.alert("Error", "Failed to update score");
        } finally {
            setProcessing(false);
        }
    };

    const handleEndOver = () => {
        Alert.alert("End Over", "Over completed. Swap ends?");
    };

    const scoreAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scoreScale.value }]
    }));

    if (loading) {
        return (
            <View style={[styles.center, { backgroundColor: '#121212' }]}>
                <ActivityIndicator size="large" color="#2563EB" />
                <Text style={styles.loadingText}>LOADING SCORING PAD...</Text>
            </View>
        );
    }

    const s = matchData?.score || {};

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* HEADER */}
            <LinearGradient
                colors={['#1e1e1e', '#121212']}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Ionicons name="close" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.scorerTitle}>OFFICIAL SCORER</Text>
                    <View style={{ width: 40 }} />
                </View>

                <Animated.View style={[styles.scoreDisplay, scoreAnimatedStyle]}>
                    <Text style={styles.mainScore}>{s.run}/{s.wickets}</Text>
                    <Text style={styles.oversDisplay}>{s.overs} OVERS</Text>
                    <Text style={styles.crrDisplay}>CRR: {matchData?.crr || '0.00'}</Text>
                </Animated.View>
            </LinearGradient>

            {/* BUTTON GRID - CALCULATOR STYLE */}
            <View style={styles.gridContainer}>

                {/* ROW 1 */}
                <View style={styles.row}>
                    <ScoreButton label="0" onPress={() => handleBallUpdate(0, 'RUN')} />
                    <ScoreButton label="1" onPress={() => handleBallUpdate(1, 'RUN')} />
                    <ScoreButton label="2" onPress={() => handleBallUpdate(2, 'RUN')} />
                    <ScoreButton label="3" onPress={() => handleBallUpdate(3, 'RUN')} />
                </View>

                {/* ROW 2 */}
                <View style={styles.row}>
                    <ScoreButton label="4" color="#8b5cf6" onPress={() => handleBallUpdate(4, 'RUN')} />
                    <ScoreButton label="6" color="#8b5cf6" onPress={() => handleBallUpdate(6, 'RUN')} />
                    <ScoreButton label="WD" color="#f59e0b" onPress={() => handleBallUpdate(0, 'EXTRA', 'WD')} />
                    <ScoreButton label="NB" color="#f59e0b" onPress={() => handleBallUpdate(0, 'EXTRA', 'NB')} />
                </View>

                {/* ROW 3 - WICKET */}
                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.wicketBtn]}
                        onPress={() => handleBallUpdate(0, 'WICKET')}
                        activeOpacity={0.7}
                    >
                        <LinearGradient
                            colors={['#ef4444', '#b91c1c']}
                            style={styles.wicketGradient}
                        >
                            <Text style={styles.wicketText}>WICKET</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={handleEndOver}>
                    <LinearGradient
                        colors={['#2563EB', '#1e40af']}
                        style={styles.endOverBtn}
                    >
                        <Text style={styles.endOverText}>END OVER</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// Sub-component for Score Button
const ScoreButton = ({ label, onPress, color = '#27272a' }: { label: string, onPress: () => void, color?: string }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.btnParams]}>
        <View style={[styles.circleBtn, { backgroundColor: color }]}>
            <Text style={styles.btnLabel}>{label}</Text>
        </View>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { color: 'rgba(255,255,255,0.4)', marginTop: 10, fontSize: 10, letterSpacing: 1.5, fontWeight: '800' },

    header: {
        paddingTop: STATUSBAR_HEIGHT + 10,
        paddingBottom: 30,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        borderBottomWidth: 1,
        borderColor: '#333'
    },
    headerTop: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20 },
    backBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
    scorerTitle: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '900', letterSpacing: 2, marginTop: 10 },

    scoreDisplay: { alignItems: 'center' },
    mainScore: { color: '#FFF', fontSize: 64, fontWeight: '900', letterSpacing: -2, lineHeight: 70 },
    oversDisplay: { color: '#2563EB', fontSize: 18, fontWeight: '800', marginTop: 5 },
    crrDisplay: { color: '#666', fontSize: 12, fontWeight: '700', marginTop: 5 },

    gridContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    btnParams: {
        width: (width - 60) / 4,
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleBtn: {
        width: '100%',
        height: '100%',
        borderRadius: 100, // Makes it a perfect circle
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    btnLabel: { color: '#FFF', fontSize: 24, fontWeight: '800' },

    wicketBtn: {
        width: '100%',
        height: 70,
        borderRadius: 35,
        overflow: 'hidden', // for gradient
    },
    wicketGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    wicketText: { color: '#FFF', fontSize: 20, fontWeight: '900', letterSpacing: 3 },

    footer: {
        padding: 30,
        paddingBottom: 50,
    },
    endOverBtn: {
        width: '100%',
        paddingVertical: 18,
        borderRadius: 15,
        alignItems: 'center',
    },
    endOverText: { color: '#FFF', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
});
