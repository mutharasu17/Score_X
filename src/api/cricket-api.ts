import { Match, CricketApiParams, ApiResponse } from '@/types/cricket';

// Free Cricket API configurations
const API_CONFIGS = {
  primary: {
    baseURL: 'https://api.cricapi.com/v1',
    apiKey: process.env.EXPO_PUBLIC_CRICAPI_KEY || '',
  },
  backup: {
    baseURL: 'https://api.api-sports.io/cricket',
    apiKey: process.env.EXPO_PUBLIC_API_SPORTS_KEY || '',
  },
};

// Rate limiting configuration
const RATE_LIMIT = {
  requestsPerSecond: 1,
  requestsPerDay: 100,
};

class CricketApiService {
  private requestCount = 0;
  private lastRequestTime = 0;

  private async rateLimit(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;

    if (timeSinceLastRequest < 1000 / RATE_LIMIT.requestsPerSecond) {
      const delay = 1000 / RATE_LIMIT.requestsPerSecond - timeSinceLastRequest;
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    this.lastRequestTime = Date.now();
    this.requestCount++;
  }

  private async makeRequest<T>(
    endpoint: string,
    params: CricketApiParams = {}
  ): Promise<ApiResponse<T>> {
    await this.rateLimit();

    try {
      // Try primary API first
      const response = await this.fetchFromAPI<T>('primary', endpoint, params);
      if (response.success) {
        return response;
      }

      // Fallback to backup API
      return await this.fetchFromAPI<T>('backup', endpoint, params);
    } catch (error) {
      console.error('API request failed:', error);
      return {
        data: [] as T,
        success: false,
        message: 'Failed to fetch data',
        timestamp: new Date().toISOString(),
      };
    }
  }

  private async fetchFromAPI<T>(
    apiType: 'primary' | 'backup',
    endpoint: string,
    params: CricketApiParams
  ): Promise<ApiResponse<T>> {
    const config = API_CONFIGS[apiType];
    const url = new URL(`${config.baseURL}/${endpoint}`);

    // Add API key
    if (config.apiKey) {
      url.searchParams.append('apikey', config.apiKey);
    }

    // Add other parameters
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return {
      data: data.data || data,
      success: true,
      timestamp: new Date().toISOString(),
    };
  }

  async getMatches(params: CricketApiParams = {}): Promise<ApiResponse<Match[]>> {
    return this.makeRequest<Match[]>('matches', params);
  }

  async getLiveMatches(): Promise<ApiResponse<Match[]>> {
    return this.makeRequest<Match[]>('matches', { status: 'live' });
  }

  async getUpcomingMatches(): Promise<ApiResponse<Match[]>> {
    return this.makeRequest<Match[]>('matches', { status: 'upcoming' });
  }

  async getFinishedMatches(params: CricketApiParams = {}): Promise<ApiResponse<Match[]>> {
    return this.makeRequest<Match[]>('matches', { ...params, status: 'finished' });
  }

  async getMatchById(matchId: string): Promise<ApiResponse<Match>> {
    return this.makeRequest<Match>(`match/${matchId}`);
  }

  // Mock data for development
  async getMockMatches(): Promise<Match[]> {
    return [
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
      },
      {
        id: '3',
        series: 'ICC World Cup 2023',
        matchType: 'ODI',
        status: 'finished',
        teams: {
          team1: { id: '5', name: 'New Zealand', shortName: 'NZ' },
          team2: { id: '6', name: 'South Africa', shortName: 'RSA' }
        },
        scores: {
          team1: { runs: 280, wickets: 8, overs: 50 },
          team2: { runs: 275, wickets: 9, overs: 50 }
        },
        venue: 'Lord\'s, London',
        date: '2023-11-18T14:00:00Z',
        result: 'New Zealand won by 5 runs',
        lastUpdated: '2023-11-18T22:30:00Z'
      }
    ];
  }
}

export const cricketApi = new CricketApiService();
