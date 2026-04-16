// function for a get request
async function fetchWeatherAlerts(state) {
    try {
        const response = await fetch(`https://api.weather.gov/alerts/active?area=${STATE_ABBR}`)

        const data = await response.json();
        console.log(data);
        clearError();
    } catch (error) {
        console.error(error);
    }
}    
