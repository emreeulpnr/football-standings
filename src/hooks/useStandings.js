import { useState, useEffect } from 'react';
import { fetchStandings, fetchMatches } from '../services/api';
import { calculateForm } from '../utils/formCalculator';

const CACHE_KEY_PREFIX = 'football_standings_';
const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

export const useStandings = (leagueId) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setError(null);
            setData(null);

            const cacheKey = `${CACHE_KEY_PREFIX}${leagueId}`;
            const cached = sessionStorage.getItem(cacheKey);

            if (cached) {
                try {
                    const { data: cachedData, timestamp } = JSON.parse(cached);
                    if (Date.now() - timestamp < CACHE_DURATION) {
                        console.log(`Using cached data for ${leagueId}`);
                        setData(cachedData);
                        setLoading(false);
                        return;
                    }
                } catch (e) {
                    sessionStorage.removeItem(cacheKey);
                }
            }

            try {
                // Fetch both standings AND matches in parallel to calculate form
                const [standingsData, matchesData] = await Promise.all([
                    fetchStandings(leagueId),
                    fetchMatches(leagueId)
                ]);

                // Merge form data into standings
                const result = standingsData.map(teamItem => {
                    const form = calculateForm(teamItem.team, matchesData);
                    return { ...teamItem, form };
                });

                setData(result);
                sessionStorage.setItem(cacheKey, JSON.stringify({
                    timestamp: Date.now(),
                    data: result
                }));
            } catch (err) {
                console.error("Error loading data:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        if (leagueId) {
            loadData();
        }
    }, [leagueId]);

    return { data, loading, error };
};
//bitmap(SVGFEFuncAElement.bind) =! class(provider.all);
