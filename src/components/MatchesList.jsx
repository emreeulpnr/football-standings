import React, { useState, useEffect, useMemo } from 'react';
import { fetchMatches } from '../services/api';
import MatchCard from './MatchCard';

const MatchesList = ({ leagueId }) => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedWeek, setSelectedWeek] = useState('');

    useEffect(() => {
        const loadMatches = async () => {
            setLoading(true);
            try {
                const data = await fetchMatches(leagueId);
                setMatches(data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        if (leagueId) {
            loadMatches();
        }
    }, [leagueId]);

    // Group matches by "Week" (Monday start)
    const weeks = useMemo(() => {
        if (!matches.length) return [];

        const groups = {};
        matches.forEach(match => {
            if (!match.date) return;
            const date = new Date(match.date);
            // Get Monday of the week
            const day = date.getDay();
            const diff = date.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
            const monday = new Date(date.setDate(diff));
            monday.setHours(0, 0, 0, 0);

            const key = monday.toISOString();
            if (!groups[key]) {
                groups[key] = {
                    label: `Hafta: ${monday.toLocaleDateString('tr-TR')}`,
                    matches: [],
                    date: monday
                };
            }
            groups[key].matches.push(match);
        });

        // Sort weeks
        return Object.entries(groups)
            .sort(([a], [b]) => new Date(a) - new Date(b))
            .map(([key, value]) => ({ id: key, ...value }));
    }, [matches]);

    // Set default week to current week or last played
    useEffect(() => {
        if (weeks.length > 0 && !selectedWeek) {
            const now = new Date();
            // Find week closest to now
            const current = weeks.find(w => {
                const weekEnd = new Date(w.date);
                weekEnd.setDate(weekEnd.getDate() + 7);
                return now >= w.date && now < weekEnd;
            });

            if (current) {
                setSelectedWeek(current.id);
            } else {
                // If not in season, show last available or first
                setSelectedWeek(weeks[weeks.length - 1].id);
            }
        }
    }, [weeks, selectedWeek]);

    if (loading) return <div className="text-center py-12 text-white/60 animate-pulse">Maçlar yükleniyor...</div>;

    if (matches.length === 0) {
        return (
            <div className="text-center py-12 text-gray-400 bg-white/5 rounded-xl border border-white/10">
                <p>Bu lig için henüz maç verisi bulunamadı.</p>
            </div>
        );
    }

    const currentMatches = weeks.find(w => w.id === selectedWeek)?.matches || [];

    return (
        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
            <div className="px-6 py-4 rounded-xl border border-white/10 flex flex-col sm:flex-row justify-between items-center bg-white/5 backdrop-blur-md gap-4">
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Fikstür
                </h2>

                {/* Week Selector */}
                <div className="relative">
                    <select
                        value={selectedWeek}
                        onChange={(e) => setSelectedWeek(e.target.value)}
                        className="appearance-none bg-black/40 border border-white/20 text-white py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer min-w-[200px]"
                    >
                        {weeks.map((week, index) => (
                            <option key={week.id} value={week.id}>
                                {index + 1}. Hafta ({new Date(week.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })})
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white/50">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentMatches.length > 0 ? (
                    currentMatches
                        // Sort matches within the week by date
                        .sort((a, b) => new Date(a.date) - new Date(b.date))
                        .map(match => (
                            <MatchCard key={match.id} match={match} />
                        ))
                ) : (
                    <div className="col-span-1 md:col-span-2 text-center py-8 text-white/40">
                        Bu hafta için maç bulunamadı.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MatchesList;
