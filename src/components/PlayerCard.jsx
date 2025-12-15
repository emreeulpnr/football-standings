import React, { useState } from 'react';

const PlayerCard = ({ player, onVote }) => {
    const [userRating, setUserRating] = useState(5);
    const [hasVoted, setHasVoted] = useState(false);

    const handleVote = () => {
        onVote(player.id, userRating);
        setHasVoted(true);
    };

    return (
        <div className="relative group perspective">
            <div className="relative w-full bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-xl overflow-hidden shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:border-sky-500/50">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-sky-500/20 blur-3xl group-hover:bg-sky-500/30 transition-all"></div>

                {/* Content */}
                <div className="p-4 flex flex-col items-center relative z-10">
                    {/* Rating Badge */}
                    <div className="absolute top-2 right-2 bg-yellow-500 text-black font-bold rounded-lg px-2 py-1 text-sm shadow-lg">
                        {player.rating.toFixed(1)}
                    </div>

                    {/* Image */}
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-sky-500 to-purple-500 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.5)]">
                        <img
                            src={player.image}
                            alt={player.name}
                            className="w-full h-full object-cover rounded-full border-2 border-black bg-gray-800"
                            onError={(e) => { e.target.src = 'https://media.api-sports.io/football/players/184.png' }} // Fallback
                        />
                    </div>

                    {/* Info */}
                    <h3 className="text-white font-bold text-lg text-center leading-tight mb-1">{player.name}</h3>
                    <p className="text-gray-400 text-xs mb-4">{player.team} | {player.position}</p>

                    {/* Rating Controls */}
                    {!hasVoted ? (
                        <div className="w-full space-y-3">
                            <div className="flex items-center justify-between px-2">
                                <span className="text-xs text-gray-500">Puanla:</span>
                                <span className="text-sky-400 font-bold text-lg">{userRating}</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                step="0.1"
                                value={userRating}
                                onChange={(e) => setUserRating(parseFloat(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
                            />
                            <button
                                onClick={handleVote}
                                className="w-full py-2 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-sky-900/50"
                            >
                                OYLA
                            </button>
                        </div>
                    ) : (
                        <div className="w-full py-3 text-center bg-green-500/10 border border-green-500/20 rounded-lg animate-pulse">
                            <span className="text-green-400 text-sm font-bold">Oyunuz Alındı!</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;
