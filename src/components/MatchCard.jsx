import React from 'react';

const MatchCard = ({ match }) => {
    const { homeTeam, awayTeam, homeScore, awayScore, status, date, homeLogo, awayLogo } = match;

    const matchDate = new Date(date).toLocaleDateString('tr-TR', {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });

    const isPlayed = status === 'FT' || status === 'AET' || status === 'PEN';
    const isLive = status === 'LIVE' || status === '1H' || status === '2H' || status === 'HT';

    return (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
            <div className="flex justify-between items-center mb-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${isLive ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-gray-400'}`}>
                    {isLive ? 'CANLI' : isPlayed ? 'MS' : matchDate}
                </span>
            </div>

            <div className="flex items-center justify-between">
                {/* Home Team */}
                <div className="flex-1 flex flex-col items-center gap-2 text-center">
                    {homeLogo ? (
                        <img src={homeLogo} alt={homeTeam} className="w-10 h-10 object-contain" />
                    ) : (
                        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-xs">?</div>
                    )}
                    <span className="text-sm font-medium text-white truncate w-full">{homeTeam}</span>
                </div>

                {/* Score */}
                <div className="mx-4 flex flex-col items-center">
                    <div className="text-2xl font-bold text-white tracking-wider bg-black/20 px-4 py-1 rounded-lg">
                        {isPlayed || isLive ? (
                            <span>{homeScore} - {awayScore}</span>
                        ) : (
                            <span className="text-lg">vs</span>
                        )}
                    </div>
                </div>

                {/* Away Team */}
                <div className="flex-1 flex flex-col items-center gap-2 text-center">
                    {awayLogo ? (
                        <img src={awayLogo} alt={awayTeam} className="w-10 h-10 object-contain" />
                    ) : (
                        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-xs">?</div>
                    )}
                    <span className="text-sm font-medium text-white truncate w-full">{awayTeam}</span>
                </div>
            </div>
        </div>
    );
};

export default MatchCard;
