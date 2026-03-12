import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { MatchCard } from './MatchCard';
import { SkeletonLoader } from '@/components/common/SkeletonLoader';
import { EmptyState } from '@/components/common/EmptyState';
import { Match } from '@/types/cricket';

type MatchType = 'live' | 'upcoming' | 'finished';

interface MatchListProps {
  matchType: MatchType;
  refreshing?: boolean;
  onRefresh?: () => void;
}

// Mock data for development
const mockMatches: Match[] = [
  {
    id: '1',
    series: 'ICC World Cup 2023',
    matchType: 'ODI',
    status: 'live',
    teams: {
      team1: { id: '1', name: 'India', shortName: 'IND' },
      team2: { id: '2', name: 'Australia', shortName: 'AUS' }
    },
    scores: {
      team1: { runs: 245, wickets: 4, overs: 35.2 },
      team2: { runs: 180, wickets: 3, overs: 28.4 }
    },
    venue: 'Wankhede Stadium, Mumbai',
    date: '2023-11-19T14:00:00Z',
    lastUpdated: '2023-11-19T17:30:00Z'
  },
  {
    id: '2',
    series: 'ICC World Cup 2023',
    matchType: 'ODI',
    status: 'upcoming',
    teams: {
      team1: { id: '3', name: 'England', shortName: 'ENG' },
      team2: { id: '4', name: 'Pakistan', shortName: 'PAK' }
    },
    scores: {
      team1: { runs: 0, wickets: 0, overs: 0 },
      team2: { runs: 0, wickets: 0, overs: 0 }
    },
    venue: 'Eden Gardens, Kolkata',
    date: '2023-11-20T14:00:00Z',
    lastUpdated: '2023-11-19T17:30:00Z'
  }
];

export const MatchList: React.FC<MatchListProps> = ({ matchType, refreshing, onRefresh }) => {
  const { theme } = useTheme();

  // TODO: Replace with actual API call
  const [matches, setMatches] = React.useState<Match[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const filteredMatches = mockMatches.filter(match => match.status === matchType);
      setMatches(filteredMatches);
      setLoading(false);
    }, 1000);
  }, [matchType]);

  const renderMatch = ({ item }: { item: Match }) => (
    <MatchCard match={item} />
  );

  const renderSkeleton = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2, 3].map((index) => (
        <SkeletonLoader key={index} style={styles.skeletonItem} />
      ))}
    </View>
  );

  if (loading) {
    return renderSkeleton();
  }

  if (matches.length === 0) {
    return (
      <EmptyState
        title={`No ${matchType} matches`}
        description={`There are no ${matchType} matches at the moment`}
        animation="empty-matches"
      />
    );
  }

  return (
    <FlatList
      data={matches}
      renderItem={renderMatch}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContainer}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
  },
  separator: {
    height: 12,
  },
  skeletonContainer: {
    padding: 16,
  },
  skeletonItem: {
    marginBottom: 12,
  },
});
