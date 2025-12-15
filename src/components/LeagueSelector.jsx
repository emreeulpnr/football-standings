import React from 'react';

const LeagueSelector = ({ leagues, currentLeague, onLeagueChange }) => {
    return (
        <div className="flex flex-wrap justify-center gap-2 mb-8 p-2 bg-white/5 rounded-2xl backdrop-blur-sm mx-auto max-w-4xl">
            {leagues.map((league) => (
                <button
                    key={league.id}
                    onClick={() => onLeagueChange(league.id)}
                    className={`
            px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden group
            ${currentLeague === league.id
                            ? 'bg-football-green text-white shadow-lg shadow-football-green/30 scale-105'
                            : 'text-gray-400 hover:text-white hover:bg-white/10'}
          `}
                >
                    <span className="relative z-10 flex items-center gap-2">
                        <span>{league.country.split(' ')[0]}</span>
                        <span>{league.name}</span>
                    </span>
                    {currentLeague === league.id && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                    )}
                </button>
            ))}
        </div>
    );
};

export default LeagueSelector;
