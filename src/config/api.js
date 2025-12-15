// Consolidated API Configuration
// We now use 'free-api-live-football-data.p.rapidapi.com' for EVERYTHING.
// This resolves DNS issues and simplifies key management.

const GLOBAL_URL = 'https://free-api-live-football-data.p.rapidapi.com';
const GLOBAL_HOST = 'free-api-live-football-data.p.rapidapi.com';

export const API_CONFIG = {
    pl: {
        leagueId: 47,
        url: `${GLOBAL_URL}/football-get-standing-all?leagueid=47&season=2024`,
        host: GLOBAL_HOST,
        matchesUrl: `${GLOBAL_URL}/football-get-all-matches-by-league?leagueid=47`,
        matchesHost: GLOBAL_HOST
    },
    laliga: {
        leagueId: 87,
        url: `${GLOBAL_URL}/football-get-standing-all?leagueid=87&season=2024`,
        host: GLOBAL_HOST,
        matchesUrl: `${GLOBAL_URL}/football-get-all-matches-by-league?leagueid=87`,
        matchesHost: GLOBAL_HOST
    },
    bundesliga: {
        leagueId: 54,
        url: `${GLOBAL_URL}/football-get-standing-all?leagueid=54&season=2024`,
        host: GLOBAL_HOST,
        matchesUrl: `${GLOBAL_URL}/football-get-all-matches-by-league?leagueid=54`,
        matchesHost: GLOBAL_HOST
    },
    seriea: {
        leagueId: 55,
        url: `${GLOBAL_URL}/football-get-standing-all?leagueid=55&season=2024`,
        host: GLOBAL_HOST,
        matchesUrl: `${GLOBAL_URL}/football-get-all-matches-by-league?leagueid=55`,
        matchesHost: GLOBAL_HOST
    },
    superlig: {
        leagueId: 71,
        url: `${GLOBAL_URL}/football-get-standing-all?leagueid=71&season=2024`,
        host: GLOBAL_HOST,
        matchesUrl: `${GLOBAL_URL}/football-get-all-matches-by-league?leagueid=71`,
        matchesHost: GLOBAL_HOST
    },
}
