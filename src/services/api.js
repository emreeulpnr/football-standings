import { API_CONFIG } from '../config/api';

const API_KEY = import.meta.env.VITE_RAPIDAPI_KEY;

export const fetchStandings = async (leagueId) => {
    const config = API_CONFIG[leagueId];
    if (!config) {
        throw new Error('League configuration not found');
    }

    console.log(`Fetching standings for ${leagueId}...`);

    try {
        const response = await fetch(config.url, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': API_KEY,
                'x-rapidapi-host': config.host
            }
        });

        if (!response.ok) {
            // Log detailed error for debugging
            console.error('API Error:', response.status);
            if (response.status === 429) throw new Error('API kotası doldu (Rate Limit Exceeded). Biraz bekleyin.');
            throw new Error(`Failed to fetch: ${response.status}`);
        }

        const data = await response.json();
        return mapStandings(data);
    } catch (error) {
        console.error('Error fetching standings:', error);
        throw error;
    }
};

export const fetchMatches = async (leagueId) => {
    const config = API_CONFIG[leagueId];
    if (!config) return [];

    console.log(`Fetching matches for ${leagueId}...`);

    try {
        const response = await fetch(config.matchesUrl, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': API_KEY,
                'x-rapidapi-host': config.matchesHost // Same host now
            }
        });

        if (!response.ok) throw new Error('Match fetch failed');

        const data = await response.json();
        return mapMatches(data);
    } catch (error) {
        console.error('Error fetching matches:', error);
        return [];
    }
};

// Mappers for 'free-api-live-football-data'
const mapStandings = (data) => {
    // Structure is response.standing array
    const list = data.response?.standing || [];

    return list.map((item, index) => ({
        rank: item.idx || index + 1,
        team: item.name || item.shortName,
        teamLogo: `https://images.fotmob.com/image_resources/logo/teamlogo/${item.id}.png`, // API provides ID, we can construct logo URL often, or use provided
        played: item.played,
        won: item.wins,
        draw: item.draws,
        lost: item.losses,
        gf: item.scoresStr ? item.scoresStr.split('-')[0] : 0, // Sometimes assumes format
        ga: item.scoresStr ? item.scoresStr.split('-')[1] : 0,
        // Fallback if gf/ga not direct
        points: item.pts,
        form: [] // This API might not send form directly in this endpoint, usually separate
    }));
};

const mapMatches = (data) => {
    const list = data.response?.matches || [];
    return list.map(m => ({
        id: m.id,
        homeTeam: m.home?.name,
        awayTeam: m.away?.name,
        homeScore: m.status?.scoreStr ? m.status.scoreStr.split('-')[0] : null,
        awayScore: m.status?.scoreStr ? m.status.scoreStr.split('-')[1] : null,
        status: m.status?.reason?.short || 'NS',
        date: m.status?.utcTime,
        homeLogo: `https://images.fotmob.com/image_resources/logo/teamlogo/${m.home?.id}.png`,
        awayLogo: `https://images.fotmob.com/image_resources/logo/teamlogo/${m.away?.id}.png`
    }));
};
