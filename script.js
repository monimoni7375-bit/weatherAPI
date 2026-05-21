const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const weatherIcon = document.getElementById("weatherIcon");

const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", () => {

  const city = cityInput.value.trim();

  if(city !== ""){
    getWeather(city);
  }

});

async function getWeather(city){

  try {

    errorMessage.textContent = "";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();

    displayWeather(data);

  }

  catch(error){

    errorMessage.textContent = error.message;

  }

}

function displayWeather(data){

  cityName.textContent = data.name;

  temperature.textContent =
    `${Math.round(data.main.temp)}°C`;

  description.textContent =
    data.weather[0].description;

  humidity.textContent =
    `${data.main.humidity}%`;

  wind.textContent =
    `${data.wind.speed} km/h`;

  const iconCode = data.weather[0].icon;

  weatherIcon.src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

}