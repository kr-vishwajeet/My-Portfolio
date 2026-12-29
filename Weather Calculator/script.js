async function getWeather() {

    let city = document.getElementById("cityInput").value.trim();

    let result = document.getElementById("weatherResult");

    if (city === "") {

        result.innerHTML = "<p class='error'>Please enter a city name!</p>";

        return;

    }

    result.innerHTML = "<p>Loading weather...</p>";

    try {

        // Get city location

        let geoResponse = await fetch(

            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`

        );

        if (!geoResponse.ok) {
            throw new Error("City search failed");
        }

        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {

            result.innerHTML = "<p class='error'>City not found!</p>";

            return;

        }

        let location = geoData.results[0];

        let latitude = location.latitude;

        let longitude = location.longitude;


        // Get weather information

        let weatherResponse = await fetch(

            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`

        );

        if (!weatherResponse.ok) {
            throw new Error("Weather request failed");
        }

        let weatherData = await weatherResponse.json();

        let weather = weatherData.current;


        // Display weather information

        result.innerHTML = `

            <h3>${location.name}, ${location.country}</h3>

            <p><strong>Temperature:</strong> ${weather.temperature_2m} °C</p>

            <p><strong>Feels Like:</strong> ${weather.apparent_temperature} °C</p>

            <p><strong>Humidity:</strong> ${weather.relative_humidity_2m}%</p>

            <p><strong>Wind Speed:</strong> ${weather.wind_speed_10m} km/h</p>

            <p><strong>Weather:</strong> ${getCondition(weather.weather_code)}</p>

        `;

    }

    catch (error) {

        result.innerHTML = "<p class='error'>Unable to get weather. Check your internet connection.</p>";

        console.log(error);

    }

}


// Convert Weather Code into Condition

function getCondition(code) {

    if (code === 0) return "Clear Sky";

    if ([1, 2, 3].includes(code)) return "Cloudy";

    if ([45, 48].includes(code)) return "Foggy";

    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";

    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";

    if ([71, 73, 75, 77].includes(code)) return "Snowy";

    if ([80, 81, 82].includes(code)) return "Rain Showers";

    if ([85, 86].includes(code)) return "Snow Showers";

    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown";

}


// Press Enter to Search

document.getElementById("cityInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        getWeather();

    }

});