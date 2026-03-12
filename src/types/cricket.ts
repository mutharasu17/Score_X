export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
}

export interface Score {
  runs: number;
  wickets: number;
  overs: number;
  balls?: number;
}

export interface Match {
  id: string;
  series: string;
  matchType: string;
  status: 'live' | 'upcoming' | 'finished';
  teams: {
    team1: Team;
    team2: Team;
  };
  scores: {
    team1: Score;
    team2: Score;
  };
  venue: string;
  date: string;
  result?: string;
  lastUpdated: string;
}

export interface MatchSummary {
  match: Match;
  currentInning?: number;
  battingTeam?: Team;
  bowlingTeam?: Team;
  runRate?: number;
  requiredRunRate?: number;
  partnership?: {
    runs: number;
    balls: number;
    players: string[];
  };
}

export interface Player {
  id: string;
  name: string;
  role: string;
  battingStyle?: string;
  bowlingStyle?: string;
}

export interface ScorecardEntry {
  player: Player;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  status: string;
}

export interface OverDetails {
  overNumber: number;
  bowler: Player;
  runs: number;
  wickets: number;
  balls: string[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
}

export interface CricketApiParams {
  page?: number;
  per_page?: number;
  timezone?: string;
  status?: string;
}
