const url = 'https://free-api-live-football-data.p.rapidapi.com/football-get-all-leagues';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'ff74232189msh3897de914f8316ap127310jsnc744fc1ac471',
        'x-rapidapi-host': 'free-api-live-football-data.p.rapidapi.com'
    }
};

(async () => {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            console.log("Endpoint failed:", response.status);
            return;
        }
        const result = await response.json();

        // Filter for our target leagues to be helpful
        const targets = ['Premier League', 'LaLiga', 'Bundesliga', 'Serie A', 'Super Lig', 'Süper Lig'];

        const found = [];
        if (result.response && result.response.leagues) {
            result.response.leagues.forEach(l => {
                if (targets.some(t => l.name && l.name.includes(t))) {
                    found.push({ id: l.id, name: l.name, country: l.country });
                }
            });
        }

        console.log("Found Leagues:", JSON.stringify(found, null, 2));

        // Also print first 5 to see structure if filter fails
        console.log("First 3 items:", JSON.stringify(result.response?.leagues?.slice(0, 3), null, 2));

    } catch (error) {
        console.error(error);
    }
})();
