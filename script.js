const apiKey = "f514434c1aa5c2d9b0835b7051f47e8a"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherIcon = document.querySelector(".weather-icon");
const tempElement = document.querySelector(".temp");
const cityElement = document.querySelector(".city");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");
const weatherContainer = document.querySelector(".weather");
const errorContainer = document.querySelector(".error");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (!response.ok) {
            // If city is not found (404 error)
            errorContainer.style.display = "block";
            weatherContainer.style.display = "none";
            return;
        }

        const data = await response.json();

        cityElement.innerHTML = data.name;
        tempElement.innerHTML = Math.round(data.main.temp) + "°c";
        humidityElement.innerHTML = data.main.humidity + "%";
        windElement.innerHTML = data.wind.speed + " km/h";

    
         switch (data.weather[0].main) {
            case "Clouds":
                weatherIcon.src = "images/clouds.png";
                break;
            case "Clear":
                weatherIcon.src = "images/clear.png";
                break;
            case "Rain":
                weatherIcon.src = "images/rain.png";
                break;
            case "Drizzle":
                weatherIcon.src = "images/drizzle.png";
                break;
            case "Mist":
                weatherIcon.src = "images/mist.png";
                break;
            default:
                weatherIcon.src = "images/clear.png";
        }

      
        weatherContainer.style.display = "block";
        errorContainer.style.display = "none";

    } catch (error) {
        console.error("Error fetching weather data:", error);
        // Handle other potential errors (e.g., network issues)
        errorContainer.textContent = "Could not fetch weather data. Please try again.";
        errorContainer.style.display = "block";
        weatherContainer.style.display = "none";
    }
}


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        checkWeather(city);
    }
});


cityInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        const city = cityInput.value.trim();
        if (city) {
            checkWeather(city);
        }
    }
});