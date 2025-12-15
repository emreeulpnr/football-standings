const fetch = globalThis.fetch;

// Trying common endpoint patterns for this API based on its style (football-get-...)
// We know league ID 47 is Premier League.
const endpoints = [
    'football-get-standing-all',
    'football-get-standings',
    'get-standing'
];

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'ff74232189msh3897de914f8316ap127310jsnc744fc1ac471',
        'x-rapidapi-host': 'free-api-live-football-data.p.rapidapi.com'
    }
};

(async () => {
    for (const ep of endpoints) {
        const url = `https://free-api-live-football-data.p.rapidapi.com/${ep}?leagueid=47&season=2023`; // Try 2023 or 2024
        console.log(`Testing ${url}...`);
        try {
            const response = await fetch(url, options);
            if (response.ok) {
                console.log(`SUCCESS with ${ep}!`);
                const data = await response.json();
                console.log(JSON.stringify(data, null, 2).slice(0, 300)); // Print start of data
                break;
            } else {
                console.log(`Failed ${ep}: ${response.status}`);
            }
        } catch (error) {
            console.error(`Error ${ep}:`, error.message);
        }
    }
})();
