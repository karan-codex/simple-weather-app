const cityInput = document.getElementById("cityInput");
const form = document.querySelector("form");
const weatherResult = document.getElementById("weatherResult");
const searchBtn = document.getElementById("searchBtn");
const API_KEY = "e63a63c1abe0cd15397186f2c4f7fefc";

async function getWeather(cityName) {
  try {
    weatherResult.innerHTML = `<div class="loader"></div>`;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    if (data.cod !== 200) {
      weatherResult.innerHTML = `<p>${data.message}</p>`;
      return;
    }

    const city = data.name;
    const country = data.sys.country;
    const temperature = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const humidity = data.main.humidity;
    const weatherDescription = data.weather[0].description
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const windSpeed = Math.round(data.wind.speed);
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    const timezone = data.timezone;
    const localTime = new Date(Date.now() + timezone * 1000);
    const timeString = localTime.toUTCString().slice(17, 22);

    weatherResult.innerHTML = `
    <div class="cityInfo"> 
    <div class="weatherCard cityCon" >
    <h2 class="city" >${city}, ${country}</h2>
    <img src="${iconUrl}" alt="${weatherDescription}">
    </div>
     <div class="weatherCard">
      <p>🌡 Temperature</p>
      <span>${temperature}°C</span>
    </div>
    
    <div class="weatherCard">
      <p>🤒 Feels Like</p>
      <span>${feelsLike}°C</span>
    </div>
    
    <div class="weatherCard">
      <p>💧 Humidity</p>
      <span>${humidity}%</span>
    </div>
    
    <div class="weatherCard">
      <p>☁ Weather</p>
      <span>${weatherDescription}</span>
    </div>
    
    <div class="weatherCard">
      <p>🌬 Wind Speed</p>
      <span>${windSpeed} m/s</span>
    </div>
    
    <div class="weatherCard">
      <p>🕒 Local Time</p>
      <span>${timeString}</span>
    </div>
        </div>
        `;
  } catch (err) {
    weatherResult.innerHTML = `
    <p>Something went wrong.</p>
    `;
    console.error(err);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const cityName = cityInput.value.trim();

  if (cityName === "") {
    weatherResult.innerHTML = `<p>Please enter a city name.</p>`;
    return;
  }

  getWeather(cityName);

  cityInput.value = "";
});
