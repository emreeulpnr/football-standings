const fetch = globalThis.fetch;

const url = 'https://free-api-live-football-data.p.rapidapi.com/football-get-all-matches-by-league?leagueid=47'; // PL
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
        const matches = data.response?.matches || [];
        if (matches.length > 0) {
            console.log("Match Object Keys:", Object.keys(matches[0]));
            console.log("Sample Match:", JSON.stringify(matches[0], null, 2));
            // Check for round info
            console.log("Round info:", matches[0].round, matches[0].roundName, matches[0].gameweek);
        } else {
            console.log("No matches found");
        }
    } catch (error) {
        console.error(error);
    }
})();
