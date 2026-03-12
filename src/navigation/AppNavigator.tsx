import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { useTheme } from '@/theme/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { LoadingScreen } from '@/components/common/LoadingScreen';

// Import screens
import { OnboardingScreen } from '@/screens/auth/OnboardingScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { SignUpScreen } from '@/screens/auth/SignUpScreen';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { TournamentsScreen } from '@/screens/tournaments/TournamentsScreen';
import { HostTournamentScreen } from '@/screens/tournaments/HostTournamentScreen';
import { TeamsScreen } from '@/screens/teams/TeamsScreen';
import { DugoutScreen } from '@/screens/dugout/DugoutScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { MatchDetailScreen } from '@/screens/match/MatchDetailScreen';

// Import Custom Tab Bar
import { CustomTabBar } from '@/components/navigation/CustomTabBar';

export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  SignUp: undefined;
  MainTabs: undefined;
  MatchDetail: { matchId: string; team1?: any; team2?: any; status?: string };
  CreateTeam: undefined;
  JoinTeam: undefined;
  HostTournament: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Tournaments: undefined;
  HostTournament: undefined;
  Teams: undefined;
  Dugout: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Cricket' }}
      />
      <Tab.Screen
        name="Tournaments"
        component={TournamentsScreen}
        options={{ title: 'Tourney' }}
      />
      <Tab.Screen
        name="Teams"
        component={TeamsScreen}
        options={{ title: 'Teams' }}
      />
      <Tab.Screen
        name="Dugout"
        component={DugoutScreen}
        options={{ title: 'Dugout' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Me' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { theme } = useTheme();
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen message="Initialising ScoreX..." />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      {!isAuthenticated ? (
        <>
          <Stack.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignUp"
            component={SignUpScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="MainTabs"
            component={MainTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HostTournament"
            component={HostTournamentScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="MatchDetail"
            component={MatchDetailScreen}
            options={{
              headerShown: false,
              presentation: 'modal',
              gestureEnabled: true,
              cardStyleInterpolator: ({ current, layouts }) => {
                return {
                  cardStyle: {
                    transform: [
                      {
                        translateY: current.progress.interpolate({
                          inputRange: [0, 1],
                          outputRange: [layouts.screen.height, 0],
                        }),
                      },
                    ],
                  },
                };
              },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};
