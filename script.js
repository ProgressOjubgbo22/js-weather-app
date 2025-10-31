let currentCity = "";
let weatherData = null;

const cityInput = document.getElementById("cityInput"); 
const getWeatherBtn = document.getElementById("getWeather");
const cityName = document.getElementById("cityName"); 
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

function updateDisplay() {
    if(!weatherData){
        cityName.textContent = "City: --";
        temperature.textContent = "Temperature: --°C";
        condition.textContent = "Condition: --";
        return;

    }

    cityName.textContent = `City: ${weatherData.name}`;
    temperature.textContent = `Temperature: ${Math.round(weatherData.main.temp)}°C`;
    condition.textContent = `Condition: ${weatherData.weather[0].description}`;

    }

    async function fetchWeather(city) {
  const apiKey = "c329d0b3de456349aa5d775ea4d418b4"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

     weatherData = await response.json();
      updateDisplay();
       } catch (error) {
        weatherData = null;
    cityName.textContent = "City not found ❌";
    temperature.textContent = "";
    condition.textContent = "";
  }
}


function resetAll(){
    currentCity = "";
    weatherData = null;
    cityInput.value = "";
    updateDisplay();
}

cityInput.addEventListener("input", (e) => {
  currentCity = e.target.value;
});

getWeatherBtn.addEventListener("click", () => {
  if (currentCity.trim()) {
    fetchWeather(currentCity.trim());
  }
});

updateDisplay();
