// services/CricketService.js

// 1. Defined Key and URL
const API_KEY = "3b191589-a8a0-4c0d-b82e-2de147fcb2ab"; 
const BASE_URL = "https://api.cricapi.com/v1";

export const getLiveMatches = async () => {
    try {
        console.log("Fetching live matches...");
        // API Call
        const response = await fetch(`${BASE_URL}/matches?apikey=${API_KEY}&offset=0`);
        const data = await response.json();

        if (data.status === "success") {
            // 2. SAFETY FILTER:
            // Only show matches that are "Live" OR (Started AND Not Ended)
            return data.data.filter(match => 
                match.ms === "live" || (match.matchStarted && !match.matchEnded)
            );
        }
        return []; // 👈 Return empty array instead of null to prevent crash
    } catch (error) {
        console.error("Error fetching live matches:", error);
        return []; // 👈 Return empty array on error
    }
};

export const getMatchScorecard = async (matchId) => {
    try {
        console.log(`Fetching scorecard for match: ${matchId}`);
        const response = await fetch(`${BASE_URL}/match_scorecard?apikey=${API_KEY}&id=${matchId}`);
        const data = await response.json();

        if (data.status === "success") {
            return data.data;
        }
        return null; // For a single object, null is okay
    } catch (error) {
        console.error(`Error fetching scorecard for ${matchId}:`, error);
        return null;
    }
};