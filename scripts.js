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

// alerts
function displayAlerts(alerts) {
    const alertContainer = document.querySelector('div');
    alertContainer.innerHTML = '';

    const alert = data.features;

    alertTitle.textContent = alert.proterties.
    headline;

    alertTitle.textContent = `Current watches, warnings, and advisories for ${STATE_ABBR}: ${alerts.length}`;

    alerts.forEach(alert => {
        const alertItem = document.createElement('li');
        alertItem.textContent = alert.properties.headline;
        alertContainer.appendChild(alertItem);
    });


} 

// clear and update
function clearError() {
    const errorContainer = document.querySelector('error');
    errorContainer.textContent = '';
    
}

