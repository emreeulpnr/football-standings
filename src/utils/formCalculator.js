export const calculateForm = (teamName, matches) => {
    if (!matches || !Array.isArray(matches)) return [];

    // Filter finished matches involving this team
    const playedMatches = matches.filter(m =>
        (m.homeTeam === teamName || m.awayTeam === teamName) &&
        (m.status === 'FT' || m.status === 'AET' || m.status === 'PEN')
    );

    // Sort by date descending (newest first)
    playedMatches.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Get last 5
    const last5 = playedMatches.slice(0, 5);

    // Map to W/D/L
    return last5.map(m => {
        const isHome = m.homeTeam === teamName;
        const homeScore = parseInt(m.homeScore);
        const awayScore = parseInt(m.awayScore);

        if (homeScore === awayScore) return 'D';
        if (isHome) {
            return homeScore > awayScore ? 'W' : 'L';
        } else {
            return awayScore > homeScore ? 'W' : 'L';
        }
    }).reverse(); // Show oldest -> newest (left to right) usually, or newest -> oldest? 
    // Standard is usually Left=Oldest, Right=Newest. 
    // My sort was Newest first. So slice gave me [Newest, ..., Oldest5th].
    // I should reverse it to display [Oldest5th, ... Newest].
};
