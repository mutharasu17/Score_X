import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
  Platform,
  StatusBar as RNStatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { getLiveMatches } from '../../../services/CricketService';

const { width } = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 50 : RNStatusBar.currentHeight || 0;

type NavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  // Dynamic Data States
  const [liveMatches, setLiveMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Logic
  const fetchContent = useCallback(async () => {
    try {
      const matches = await getLiveMatches();
      if (matches) {
        setLiveMatches(matches);
      }
    } catch (error) {
      console.error("Home Data Fetch Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();

    // Auto-refresh every 60 seconds for live scores
    const interval = setInterval(fetchContent, 60000);
    return () => clearInterval(interval);
  }, [fetchContent]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchContent();
  };

  // Section Header Component
  const SectionHeader = ({ title, icon, showViewAll = true }: { title: string; icon?: string; showViewAll?: boolean }) => (
    <View style={styles.sectionHeader}>
      <View style={styles.headerLeft}>
        {icon && <Ionicons name={icon as any} size={20} color="#FFFFFF" style={{ marginRight: 8 }} />}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {showViewAll && (
        <TouchableOpacity>
          <Text style={styles.viewAllLabel}>View All</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  // Helper to split score like "176/7 (20)"
  const parseScore = (scoreStr: string) => {
    if (!scoreStr) return { runs: '0/0', overs: '(0)' };
    const parts = scoreStr.split(' ');
    return {
      runs: parts[0] || '0/0',
      overs: parts[1] || '(0)'
    };
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2563EB" />
        }
      >

        {/* 1. Header Section */}
        <View style={styles.topHeader}>
          <View>
            <Text style={styles.greetingSub}>Welcome back,</Text>
            <Text style={styles.greetingMain}>Cricket Fan! 👋</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* 2. Live Now Section */}
        <View style={styles.section}>
          <SectionHeader title="Live Now" />

          {loading ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#2563EB" />
            </View>
          ) : liveMatches.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={width - 40}
              decelerationRate="fast"
            >
              {liveMatches.map((match, index) => {
                const score1 = parseScore(match.t1s);
                const score2 = parseScore(match.t2s);

                return (
                  <TouchableOpacity
                    key={match.id || index}
                    style={[styles.liveCard, { width: width - 40, marginRight: 15 }]}
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('MatchDetail', {
                      matchId: match.id,
                      team1: { name: match.t1, img: match.t1img },
                      team2: { name: match.t2, img: match.t2img }
                    })}
                  >
                    <View style={styles.liveCardHeader}>
                      <Text style={styles.tournamentLabel} numberOfLines={1}>
                        {match.series || match.name || "INTERNATIONAL MATCH"}
                      </Text>
                      <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <Text style={styles.liveText}>LIVE</Text>
                      </View>
                    </View>

                    <View style={styles.scoreRow}>
                      <View style={styles.teamScoreBox}>
                        <Text style={styles.teamCode}>{match.t1 || "T1"}</Text>
                        <Text style={styles.teamRuns}>{score1.runs} <Text style={styles.oversText}>{score1.overs}</Text></Text>
                      </View>

                      <View style={styles.vsCircle}>
                        <Text style={styles.vsText}>vs</Text>
                      </View>

                      <View style={[styles.teamScoreBox, { alignItems: 'flex-end' }]}>
                        <Text style={styles.teamCode}>{match.t2 || "T2"}</Text>
                        <Text style={styles.teamRuns}>{score2.runs} <Text style={styles.oversText}>{score2.overs}</Text></Text>
                      </View>
                    </View>

                    <View style={styles.locationRow}>
                      <Ionicons name="location" size={14} color="rgba(255,255,255,0.7)" />
                      <Text style={styles.locationText}>{match.venue || "Global Stadium"}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          ) : (
            <View style={styles.noLiveContainer}>
              <Text style={styles.noLiveText}>No live matches at the moment.</Text>
            </View>
          )}
        </View>

        {/* 3. Performance Highlights Section (Mocked for Visuals) */}
        <View style={styles.section}>
          <SectionHeader title="Performance Highlights" icon="flash" />
          <View style={styles.highlightsRow}>
            {/* Card 1: Top Scorer */}
            <View style={styles.highlightCard}>
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=200' }}
                  style={styles.avatar}
                />
              </View>
              <Text style={styles.highlightRole}>Top Scorer</Text>
              <Text style={styles.playerName}>Virat Kohli</Text>
              <Text style={styles.playerStats}>102 (84) vs AUS</Text>
            </View>

            {/* Card 2: Best Bowler */}
            <View style={styles.highlightCard}>
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=200' }}
                  style={styles.avatar}
                />
              </View>
              <Text style={styles.highlightRole}>Best Bowler</Text>
              <Text style={styles.playerName}>Jasprit Bumrah</Text>
              <Text style={styles.playerStats}>4/24 (10) vs AUS</Text>
            </View>
          </View>
        </View>

        {/* 4. Upcoming Fixtures Section */}
        <View style={[styles.section, { marginBottom: 120 }]}>
          <SectionHeader title="Upcoming Fixtures" icon="calendar" />
          <TouchableOpacity style={styles.upcomingCard}>
            <View style={styles.upcomingHeader}>
              <Text style={styles.seriesName}>ASHES 2024</Text>
              <View style={styles.upcomingBadge}>
                <Text style={styles.upcomingText}>UPCOMING</Text>
              </View>
            </View>

            <View style={styles.upcomingMatchRow}>
              <Text style={styles.matchupTeam}>Australia</Text>
              <Text style={styles.upcomingVs}>vs</Text>
              <Text style={[styles.matchupTeam, { textAlign: 'right' }]}>England</Text>
            </View>

            <View style={styles.placeholderScores}>
              <Text style={styles.scorePlaceholder}>0/0</Text>
              <Text style={styles.scorePlaceholder}>0/0</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: STATUSBAR_HEIGHT + 10,
    paddingBottom: 20,
  },
  greetingSub: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  greetingMain: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 2,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  viewAllLabel: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
  },
  loaderContainer: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noLiveContainer: {
    height: 100,
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noLiveText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  liveCard: {
    backgroundColor: '#2563EB',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  liveCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  tournamentLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    flex: 1,
    marginRight: 10,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamScoreBox: {
    flex: 1,
  },
  teamCode: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  teamRuns: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  oversText: {
    fontSize: 12,
    fontWeight: '400',
    opacity: 0.7,
  },
  vsCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
  },
  vsText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  locationText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginLeft: 6,
  },
  highlightsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  highlightCard: {
    backgroundColor: '#1E1E1E',
    width: (width - 55) / 2,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  imageContainer: {
    marginBottom: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  highlightRole: {
    color: '#2563EB',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  playerName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  playerStats: {
    color: '#9CA3AF',
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
  upcomingCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 16,
  },
  upcomingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seriesName: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '600',
  },
  upcomingBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  upcomingText: {
    color: '#000000',
    fontSize: 9,
    fontWeight: '900',
  },
  upcomingMatchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  matchupTeam: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    width: '40%',
  },
  upcomingVs: {
    color: '#4B5563',
    fontSize: 12,
    fontWeight: '700',
  },
  placeholderScores: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  scorePlaceholder: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: '600',
  },
});
