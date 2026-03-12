import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Dimensions,
  StatusBar,
  Platform,
  StatusBar as RNStatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getMatchScorecard } from '../../../services/CricketService';
import { useTheme } from '@/theme/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  FadeInDown,
  FadeInUp,
  Layout
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight || 0;

// --- Types & Interfaces ---
interface Batsman {
  name: string;
  runs: string | number;
  balls: string | number;
  fours: string | number;
  sixes: string | number;
  sr: string | number;
}

interface Bowler {
  name: string;
  o: string | number;
  m: string | number;
  r: string | number;
  w: string | number;
  eco: string | number;
}

interface MatchData {
  score: {
    run: string | number;
    wickets: string | number;
    overs: string | number;
  };
  team1Name: string;
  team2Name: string;
  status: string;
  crr: string | number;
  req: string | number;
  batsmen: Batsman[];
  bowlers: Bowler[];
}

const MOCK_MATCH_DATA: MatchData = {
  score: { run: "176", wickets: "7", overs: "20.0" },
  team1Name: "India",
  team2Name: "South Africa",
  status: "IND won by 7 runs",
  crr: "8.80",
  req: "8.00",
  batsmen: [
    { name: "Virat Kohli*", runs: 82, balls: 53, fours: 6, sixes: 4, sr: 154.7 },
    { name: "Hardik Pandya", runs: 40, balls: 37, fours: 1, sixes: 2, sr: 108.1 },
    { name: "Rohit Sharma", runs: 4, balls: 7, fours: 0, sixes: 0, sr: 57.1 }
  ],
  bowlers: [
    { name: "Haris Rauf", o: 4, m: 0, r: 36, w: 2, eco: 9.0 },
    { name: "Naseem Shah", o: 4, m: 0, r: 29, w: 1, eco: 7.25 },
    { name: "Shaheen Afridi", o: 4, m: 0, r: 34, w: 0, eco: 8.5 }
  ]
};

type MatchDetailRouteProp = RouteProp<RootStackParamList, 'MatchDetail'>;

export const MatchDetailScreen: React.FC = () => {
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<MatchDetailRouteProp>();
  const { matchId, team1, team2 } = route.params;

  const [loading, setLoading] = useState(true);
  const [fullData, setFullData] = useState<MatchData | null>(null);
  const [activeTab, setActiveTab] = useState('Scoreboard');

  // Animation values
  const headerTranslateY = useSharedValue(-200);
  const contentOpacity = useSharedValue(0);

  const fetchScorecard = async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      const data = await getMatchScorecard(matchId);
      if (data && data.score) {
        setFullData(data);
      } else {
        setFullData(MOCK_MATCH_DATA);
      }
    } catch (error) {
      console.error("Scorecard fetch error:", error);
      if (!fullData) setFullData(MOCK_MATCH_DATA);
    } finally {
      if (!isSilent) {
        setLoading(false);
        // Trigger animations
        headerTranslateY.value = withSpring(0, { damping: 12 });
        contentOpacity.value = withDelay(300, withSpring(1));
      }
    }
  };

  useEffect(() => {
    fetchScorecard();
    const interval = setInterval(() => fetchScorecard(true), 30000);
    return () => clearInterval(interval);
  }, [matchId]);

  const animatedHeaderStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const animatedContentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  if (loading && !fullData) {
    return (
      <View style={[styles.loaderContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={[styles.loaderText, { color: theme.colors.textSecondary }]}>Entering Match Center...</Text>
      </View>
    );
  }

  const data = fullData || MOCK_MATCH_DATA;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Animated Header */}
      <Animated.View style={[styles.headerCardContainer, animatedHeaderStyle]}>
        <LinearGradient
          colors={['#2563EB', '#1D4ED8']}
          style={styles.headerCard}
        >
          <View style={styles.topNav}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="chevron-down" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>MATCH CENTER</Text>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="share-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.matchScoreRow}>
            <View style={styles.teamSide}>
              <Animated.View entering={FadeInUp.delay(400)} style={styles.logoContainer}>
                <Image
                  source={{ uri: team1?.img || 'https://cdn-icons-png.flaticon.com/512/3209/3209142.png' }}
                  style={styles.teamLogo}
                />
              </Animated.View>
              <Text style={styles.teamNameText}>{data.team1Name}</Text>
            </View>

            <View style={styles.scoreCenter}>
              <Text style={styles.liveScoreText}>{data.score.run}-{data.score.wickets}</Text>
              <Text style={styles.oversText}>({data.score.overs} OV)</Text>
            </View>

            <View style={styles.teamSide}>
              <Animated.View entering={FadeInUp.delay(400)} style={styles.logoContainer}>
                <Image
                  source={{ uri: team2?.img || 'https://cdn-icons-png.flaticon.com/512/3209/3209121.png' }}
                  style={styles.teamLogo}
                />
              </Animated.View>
              <Text style={styles.teamNameText}>{data.team2Name}</Text>
            </View>
          </View>

          <View style={styles.analyticRow}>
            <View style={styles.analyticItem}>
              <Text style={styles.analyticLabel}>CRR</Text>
              <Text style={styles.analyticValue}>{data.crr}</Text>
            </View>
            <View style={styles.vDivider} />
            <View style={styles.analyticItem}>
              <Text style={styles.analyticLabel}>REQ</Text>
              <Text style={styles.analyticValue}>{data.req}</Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        style={animatedContentStyle}
      >
        <View style={styles.tabContainer}>
          {['Info', 'Live', 'Scoreboard', 'Squad'].map((tab, index) => (
            <Animated.View key={tab} entering={FadeInDown.delay(500 + index * 100)}>
              <TouchableOpacity
                onPress={() => setActiveTab(tab)}
                style={[
                  styles.tabPill,
                  activeTab === tab && { backgroundColor: theme.colors.accent }
                ]}
              >
                <Text style={[
                  styles.tabLabel,
                  activeTab === tab ? { color: '#FFFFFF' } : { color: theme.colors.textSecondary }
                ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <Animated.View
          entering={FadeInDown.delay(700)}
          style={[styles.statusBanner, { backgroundColor: theme.colors.surface, borderLeftColor: theme.colors.accent }]}
        >
          <Text style={[styles.statusText, { color: theme.colors.text }]}>
            {data.status}
          </Text>
        </Animated.View>

        {activeTab === 'Scoreboard' ? (
          <View style={styles.statsLayout}>
            {/* Batter Table */}
            <Animated.View
              entering={FadeInDown.delay(800)}
              style={[styles.statsCard, { backgroundColor: theme.colors.surface }]}
            >
              <View style={styles.tableHeader}>
                <Text style={[styles.tableTitle, { color: theme.colors.accent }]}>BATTING</Text>
                <View style={styles.colIndicators}>
                  <Text style={styles.indicatorText}>R</Text>
                  <Text style={styles.indicatorText}>B</Text>
                  <Text style={styles.indicatorText}>SR</Text>
                </View>
              </View>
              {data.batsmen.map((b, i) => (
                <View key={i} style={[styles.playerRow, i === data.batsmen.length - 1 && { borderBottomWidth: 0 }]}>
                  <Text style={[styles.playerName, { color: theme.colors.text }]}>{b.name}</Text>
                  <View style={styles.playerStats}>
                    <Text style={[styles.statValue, { color: theme.colors.text }]}>{b.runs}</Text>
                    <Text style={styles.statSubValue}>{b.balls}</Text>
                    <Text style={styles.statSrValue}>{b.sr}</Text>
                  </View>
                </View>
              ))}
            </Animated.View>

            {/* Bowler Table */}
            <Animated.View
              entering={FadeInDown.delay(900)}
              style={[styles.statsCard, { backgroundColor: theme.colors.surface, marginTop: 20 }]}
            >
              <View style={styles.tableHeader}>
                <Text style={[styles.tableTitle, { color: theme.colors.accent }]}>BOWLING</Text>
                <View style={styles.colIndicators}>
                  <Text style={styles.indicatorText}>O</Text>
                  <Text style={styles.indicatorText}>R</Text>
                  <Text style={styles.indicatorText}>W</Text>
                </View>
              </View>
              {data.bowlers.map((b, i) => (
                <View key={i} style={[styles.playerRow, i === data.bowlers.length - 1 && { borderBottomWidth: 0 }]}>
                  <Text style={[styles.playerName, { color: theme.colors.text }]}>{b.name}</Text>
                  <View style={styles.playerStats}>
                    <Text style={[styles.statValue, { color: theme.colors.text }]}>{b.o}</Text>
                    <Text style={styles.statSubValue}>{b.r}</Text>
                    <Text style={[styles.statSrValue, { color: theme.colors.accent, fontWeight: '800' }]}>{b.w}</Text>
                  </View>
                </View>
              ))}
            </Animated.View>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="stats-chart-outline" size={48} color={theme.colors.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>Live Commentary coming soon...</Text>
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 15,
    fontSize: 14,
    fontWeight: '600',
  },
  headerCardContainer: {
    zIndex: 10,
    elevation: 10,
  },
  headerCard: {
    paddingTop: STATUSBAR_HEIGHT + 10,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  matchScoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  teamSide: {
    flex: 1,
    alignItems: 'center',
  },
  logoContainer: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  teamLogo: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
  },
  teamNameText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  scoreCenter: {
    flex: 1.5,
    alignItems: 'center',
  },
  liveScoreText: {
    color: '#FFF',
    fontSize: 42,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  oversText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '700',
    marginTop: -5,
  },
  analyticRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingVertical: 14,
    borderRadius: 20,
    marginTop: 20,
    marginHorizontal: 10,
  },
  analyticItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  analyticLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '800',
    marginRight: 8,
  },
  analyticValue: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
  },
  vDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,
  },
  tabPill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  statusBanner: {
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 20,
    borderLeftWidth: 5,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 22,
  },
  statsLayout: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  statsCard: {
    borderRadius: 25,
    paddingVertical: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(156, 163, 175, 0.1)',
  },
  tableTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  colIndicators: {
    flexDirection: 'row',
    width: 140,
    justifyContent: 'space-between',
  },
  indicatorText: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '900',
    width: 40,
    textAlign: 'center',
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(156, 163, 175, 0.05)',
  },
  playerName: {
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
  playerStats: {
    flexDirection: 'row',
    width: 140,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '900',
    width: 40,
    textAlign: 'center',
  },
  statSubValue: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  statSrValue: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  emptyState: {
    padding: 80,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 20,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  }
});
