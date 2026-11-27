
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const message = document.getElementById("message");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");

// Add your NEW OpenWeather API key here
const API_KEY = "2e75c5919d071903b0ab90de94467216";


// Search form
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        weatherResult.classList.add("hidden");
        return;
    }

    getWeather(city);
});


// Get weather data
async function getWeather(city) {

    if (
        API_KEY === "PASTE_YOUR_NEW_API_KEY_HERE" ||
        API_KEY.trim() === ""
    ) {
        message.textContent =
            "Please add your OpenWeather API key in script.js.";

        weatherResult.classList.add("hidden");
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Searching...";

    message.textContent = "Getting weather information...";
    weatherResult.classList.add("hidden");

    try {

        // Step 1: Get city coordinates
        const geoURL =
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            if (geoResponse.status === 401) {
                throw new Error(
                    "Invalid API key. Check your OpenWeather API key."
                );
            }

            if (geoResponse.status === 429) {
                throw new Error(
                    "Too many requests. Please try again later."
                );
            }

            throw new Error(
                `City search failed. Error code: ${geoResponse.status}`
            );
        }

        const locations = await geoResponse.json();

        if (!Array.isArray(locations) || locations.length === 0) {
            throw new Error(
                "City not found. Try a different city name."
            );
        }

        const location = locations[0];

        const latitude = location.lat;
        const longitude = location.lon;

        // Step 2: Get current weather
        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            if (weatherResponse.status === 401) {
                throw new Error(
                    "Weather API key is invalid or not activated yet."
                );
            }

            throw new Error(
                `Weather request failed. Error code: ${weatherResponse.status}`
            );
        }

        const data = await weatherResponse.json();

        // Step 3: Display weather
        displayWeather(data, location);

        message.textContent = "Weather information updated.";

    } catch (error) {

        console.error("Weather app error:", error);

        message.textContent =
            error.message || "Something went wrong. Please try again.";

        weatherResult.classList.add("hidden");

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "Search";

    }
}


// Display weather information
function displayWeather(data, location) {

    const country = location.country || "";
    const state = location.state
        ? `, ${location.state}`
        : "";

    cityName.textContent =
        `${data.name}${state}, ${country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    weatherDescription.textContent =
        data.weather[0].description;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    // Weather icon
    const iconCode = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    weatherResult.classList.remove("hidden");
}
