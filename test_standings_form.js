const fetch = globalThis.fetch;

const url = 'https://free-api-live-football-data.p.rapidapi.com/football-get-standing-all?leagueid=47&season=2024';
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
        const data = await response.json();
        const firstTeam = data.response?.standing?.[0];

        console.log("Team Data Keys:", Object.keys(firstTeam || {}));
        console.log("Full Team Data:", JSON.stringify(firstTeam, null, 2));
    } catch (error) {
        console.error(error);
    }
})();
