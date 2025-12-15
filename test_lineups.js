const fetch = globalThis.fetch;

const endpoints = [
    'football-get-match-lineups',
    'football-get-team-squad',
    'get-match-lineups'
];

// Use a known match ID from a previous test or generic
// Example Match ID (from Liverpool game seen earlier): 4813374
const matchId = '4813374';

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'ff74232189msh3897de914f8316ap127310jsnc744fc1ac471',
        'x-rapidapi-host': 'free-api-live-football-data.p.rapidapi.com'
    }
};

(async () => {
    for (const ep of endpoints) {
        const url = `https://free-api-live-football-data.p.rapidapi.com/${ep}?matchid=${matchId}&teamid=8650`;
        console.log(`Testing ${url}...`);
        try {
            const response = await fetch(url, options);
            if (response.ok) {
                console.log(`SUCCESS with ${ep}!`);
                const data = await response.json();
                console.log(JSON.stringify(data, null, 2).slice(0, 500));
                break;
            } else {
                console.log(`Failed ${ep}: ${response.status}`);
            }
        } catch (error) {
            console.error(`Error ${ep}:`, error.message);
        }
    }
})();
