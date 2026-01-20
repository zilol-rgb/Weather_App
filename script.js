/* =======================
   CONFIGURATION
======================= */
const apiKey = "92d2ff658f2c9ac93abdd596a9726085";
const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

/* =======================
   DOM ELEMENTS
======================= */
const searchForm  = document.querySelector(".search");
const searchBox   = document.querySelector(".search input");
const locationBtn = document.querySelector(".location-btn");
const weatherIcon = document.querySelector(".weather-icon");
const weatherBox  = document.querySelector(".weather");
const errorBox    = document.querySelector(".error");

/* =======================
   EVENT LISTENERS
======================= */

// Search by city (click or Enter key)
searchForm.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload
    checkWeather(searchBox.value);
});

// Search by geolocation
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        showError("Geolocation is not supported by your browser");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const latitude  = position.coords.latitude;
            const longitude = position.coords.longitude;
            getWeatherByCoords(latitude, longitude);
        },
        function () {
            showError("Location access denied");
        }
    );
});

/* =======================
   FETCH WEATHER BY CITY
======================= */
async function checkWeather(city) {
    try {
        const response = await fetch(
            apiUrl + city + `&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        showError("Invalid city name");
    }
}

/* =======================
   FETCH WEATHER BY COORDS
======================= */
async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?units=metric&lat=${lat}&lon=${lon}&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("Weather fetch failed");
        }

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        showError("Unable to fetch location weather");
    }
}

/* =======================
   UPDATE UI
======================= */
function updateUI(data) {
    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent =
        Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").textContent =
        data.main.humidity + "%";
    document.querySelector(".wind").textContent =
        data.wind.speed + " km/h";

    // Weather icon mapping
    const icons = {
        Clouds: "clouds.png",
        Clear: "clear.png",
        Rain: "rain.png",
        Drizzle: "drizzle.png",
        Mist: "mist.png"
    };

    weatherIcon.src =
        "images/" + (icons[data.weather[0].main] || "clear.png");

    weatherBox.style.display = "block";
    errorBox.style.display = "none";
}

/* =======================
   ERROR HANDLING
======================= */
function showError(message) {
    errorBox.querySelector("p").textContent = message;
    errorBox.style.display = "block";
    weatherBox.style.display = "none";
}