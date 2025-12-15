import React, { useState, useEffect } from 'react';
import PlayerCard from './PlayerCard';
import { mockPlayers } from '../data/mockPlayers';

const VotingPage = ({ leagueId }) => {
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        // Load initial players (simulate API call)
        // In a real app, we would merge with user's local storage votes here
        const storedVotes = JSON.parse(localStorage.getItem('user_votes') || '{}');

        // Filter players by current league
        const leaguePlayers = mockPlayers.filter(p => p.league === leagueId);
        setPlayers(leaguePlayers);
    }, [leagueId]);

    const handleVote = (id, rating) => {
        // Simulate API update
        setPlayers(prevPlayers => prevPlayers.map(p => {
            if (p.id === id) {
                // Calculate new weighted rating (simplified)
                const newVotes = p.votes + 1;
                const newRating = ((p.rating * p.votes) + rating) / newVotes;
                return { ...p, rating: newRating, votes: newVotes };
            }
            return p;
        }).sort((a, b) => b.rating - a.rating)); // Re-sort immediately

        // Save to local storage to prevent massive spam (simple check)
        const storedVotes = JSON.parse(localStorage.getItem('user_votes') || '{}');
        storedVotes[id] = rating;
        localStorage.setItem('user_votes', JSON.stringify(storedVotes));
    };

    return (
        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
            <div className="px-6 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-purple-400">
                    Haftanın Yıldızları
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                    Bu haftanın en iyi performans gösteren oyuncularını oylayın. Sizin oylarınızla "Taraftarın Takımı" belirlensin!
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {players.map(player => (
                    <PlayerCard key={player.id} player={player} onVote={handleVote} />
                ))}
            </div>
        </div>
    );
};

export default VotingPage;
