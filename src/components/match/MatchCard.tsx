import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { Match } from '@/types/cricket';
import { Ionicons } from '@expo/vector-icons';

interface MatchCardProps {
  match: Match;
  onPress?: (match: Match) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, onPress }) => {
  const { theme } = useTheme();

  const getStatusColor = () => {
    switch (match.status) {
      case 'live': return theme.colors.live;
      case 'upcoming': return theme.colors.upcoming;
      case 'finished': return theme.colors.finished;
      default: return theme.colors.textSecondary;
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case 'live': return 'LIVE';
      case 'upcoming': return 'UPCOMING';
      case 'finished': return 'FINISHED';
      default: return (match.status as string).toUpperCase();
    }
  };

  const formatScore = (score: { runs: number; wickets: number; overs: number }) => {
    return `${score.runs}/${score.wickets} (${score.overs} ov)`;
  };

  const handlePress = () => {
    onPress?.(match);
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          shadowColor: theme.colors.text,
        }
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      {/* Status Bar */}
      <View style={styles.statusBar}>
        <View style={styles.statusLeft}>
          <Text style={[styles.series, { color: theme.colors.textSecondary }]}>
            {match.series}
          </Text>
          <Text style={[styles.matchType, { color: theme.colors.textSecondary }]}>
            {match.matchType}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          {match.status === 'live' && (
            <View style={styles.liveIndicator}>
              <View style={[styles.liveDot, { backgroundColor: '#FF0000' }]} />
            </View>
          )}
          <Text style={[styles.statusText, { color: '#FFFFFF' }]}>
            {getStatusText()}
          </Text>
        </View>
      </View>

      {/* Teams and Scores */}
      <View style={styles.matchContent}>
        {/* Team 1 */}
        <View style={styles.teamRow}>
          <Text style={[styles.teamName, { color: theme.colors.text }]}>
            {match.teams.team1.name}
          </Text>
          <Text style={[styles.score, { color: theme.colors.text }]}>
            {formatScore(match.scores.team1)}
          </Text>
        </View>

        {/* VS */}
        <View style={styles.vsContainer}>
          <Text style={[styles.vs, { color: theme.colors.textSecondary }]}>VS</Text>
        </View>

        {/* Team 2 */}
        <View style={styles.teamRow}>
          <Text style={[styles.teamName, { color: theme.colors.text }]}>
            {match.teams.team2.name}
          </Text>
          <Text style={[styles.score, { color: theme.colors.text }]}>
            {formatScore(match.scores.team2)}
          </Text>
        </View>
      </View>

      {/* Match Info */}
      <View style={styles.matchInfo}>
        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={14}
            color={theme.colors.textSecondary}
          />
          <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
            {match.venue}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons
            name="time-outline"
            size={14}
            color={theme.colors.textSecondary}
          />
          <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
            {new Date(match.date).toLocaleDateString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginVertical: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statusLeft: {
    flex: 1,
  },
  series: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  matchType: {
    fontSize: 11,
    fontWeight: 'normal',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 70,
    justifyContent: 'center',
  },
  liveIndicator: {
    marginRight: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  matchContent: {
    marginBottom: 12,
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  score: {
    fontSize: 16,
    fontWeight: '500',
  },
  vsContainer: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  vs: {
    fontSize: 12,
    fontWeight: 'normal',
  },
  matchInfo: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    marginLeft: 6,
  },
});
