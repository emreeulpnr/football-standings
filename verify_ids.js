const fetch = globalThis.fetch;
const ids = [47, 87, 54, 55, 71];

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'ff74232189msh3897de914f8316ap127310jsnc744fc1ac471',
        'x-rapidapi-host': 'free-api-live-football-data.p.rapidapi.com'
    }
};

(async () => {
    for (const id of ids) {
        const url = `https://free-api-live-football-data.p.rapidapi.com/football-get-league-detail?leagueid=${id}`;
        try {
            const response = await fetch(url, options);
            const data = await response.json();
            const name = data.response?.leagues?.name || 'Unknown';
            const country = data.response?.leagues?.country || 'Unknown';
            console.log(`ID ${id}: ${name} (${country})`);
        } catch (error) {
            console.error(`ID ${id} failed`, error.message);
        }
    }
})();
