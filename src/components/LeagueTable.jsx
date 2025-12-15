import React from 'react';

const FormBadge = ({ result }) => {
    const colors = {
        'W': 'bg-green-500 text-white border-green-400',
        'D': 'bg-gray-500 text-white border-gray-400',
        'L': 'bg-red-500 text-white border-red-400',
    };

    // Normalize result character
    const char = result ? result.charAt(0).toUpperCase() : '-';

    return (
        <span className={`flex items-center justify-center w-6 h-6 rounded-md text-[10px] font-bold border border-opacity-50 shadow-sm ${colors[char] || 'bg-gray-700 border-gray-600'}`}>
            {char}
        </span>
    );
};

const LeagueTable = ({ data, leagueName }) => {
    if (!data) return <div className="p-8 text-center text-gray-400">Veri bulunamadı.</div>;

    // Determine status color based on rank
    const getStatusColor = (rank) => {
        // Generic rules for Top 5 leagues
        if (rank <= 4) return 'border-l-4 border-l-green-500 bg-green-500/5'; // Champions League
        if (rank === 5) return 'border-l-4 border-l-blue-500 bg-blue-500/5';   // Europa League
        if (rank === 6) return 'border-l-4 border-l-orange-500 bg-orange-500/5'; // Conference League (approx)
        if (rank >= 18) return 'border-l-4 border-l-red-500 bg-red-500/5';     // Relegation
        return 'border-l-4 border-l-transparent';
    };

    return (
        <div className="glass-panel overflow-hidden animate-[fadeIn_0.5s_ease-out]">
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    {leagueName} Puan Durumu
                </h2>
                <div className="flex gap-2">
                    <span className="text-xs flex items-center gap-1 text-gray-400"><span className="w-2 h-2 rounded-full bg-green-500"></span> ŞL</span>
                    <span className="text-xs flex items-center gap-1 text-gray-400"><span className="w-2 h-2 rounded-full bg-blue-500"></span> AL</span>
                    <span className="text-xs flex items-center gap-1 text-gray-400"><span className="w-2 h-2 rounded-full bg-red-500"></span> Düşme</span>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-xs font-semibold tracking-wide text-gray-400 border-b border-white/5 uppercase">
                            <th className="px-4 py-3 w-16 text-center">Sıra</th>
                            <th className="px-4 py-3">Takım</th>
                            <th className="px-4 py-3 w-12 text-center text-white/50" title="Oynanan">O</th>
                            <th className="px-4 py-3 w-12 text-center text-white/50" title="Galibiyet">G</th>
                            <th className="px-4 py-3 w-12 text-center text-white/50" title="Beraberlik">B</th>
                            <th className="px-4 py-3 w-12 text-center text-white/50" title="Mağlubiyet">M</th>
                            <th className="px-4 py-3 w-12 text-center text-white/50 hidden md:table-cell" title="Averaj">Av</th>
                            <th className="px-4 py-3 w-16 text-center font-bold text-white" title="Puan">P</th>
                            <th className="px-4 py-3 w-40 text-center hidden md:table-cell">Son 5</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {data.map((row) => (
                            <tr
                                key={row.team}
                                className={`hover:bg-white/10 transition-colors duration-200 group ${getStatusColor(row.rank)}`}
                            >
                                <td className="px-4 py-3 text-center">
                                    <span className="font-mono text-gray-400 font-bold">{row.rank}</span>
                                </td>
                                <td className="px-4 py-3 font-medium text-white group-hover:text-football-light transition-colors">
                                    <div className="flex items-center gap-3">
                                        {row.teamLogo && (
                                            <img
                                                src={row.teamLogo}
                                                alt={row.team}
                                                className="w-8 h-8 object-contain drop-shadow-md"
                                                loading="lazy"
                                            />
                                        )}
                                        <span className="text-sm md:text-base tracking-tight">{row.team}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-center text-gray-400 font-light">{row.played}</td>
                                <td className="px-4 py-3 text-center text-gray-400 font-light">{row.won}</td>
                                <td className="px-4 py-3 text-center text-gray-400 font-light">{row.draw}</td>
                                <td className="px-4 py-3 text-center text-gray-400 font-light">{row.lost}</td>
                                <td className="px-4 py-3 text-center text-gray-400 hidden md:table-cell">
                                    <span className={row.gf - row.ga > 0 ? 'text-green-400' : row.gf - row.ga < 0 ? 'text-red-400' : 'text-gray-500'}>
                                        {row.gf - row.ga > 0 ? '+' : ''}{row.gf - row.ga}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-center font-bold text-lg text-white tabular-nums">
                                    {row.points}
                                </td>
                                <td className="px-4 py-3 text-center hidden md:table-cell">
                                    <div className="flex justify-center gap-1.5">
                                        {row.form.map((result, i) => (
                                            <FormBadge key={i} result={result} />
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeagueTable;
