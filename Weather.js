// // Toggle dark/light mode
// document.getElementById('themeToggle').addEventListener('click', () => {
//   document.body.classList.toggle('dark');
// });

// // Dummy handler (we'll replace with API fetch in Step 3)
// document.getElementById('search-form').addEventListener('submit', function (e) {
//   e.preventDefault();
//   const city = document.getElementById('city-input').value.trim();
//   const status = document.getElementById('status');
//   status.hidden = false;
//   status.textContent = city
//     ? `Looking up weather for "${city}"… (API comes next!)`
//     : 'Please enter a city.';
// });


const apiKey = "4d408a3db93a10bf440f70647d07f99a";
const form = document.querySelector("form");
const searchInput = document.querySelector("input[type='text']");
const weatherCard = document.querySelector(".weather");
const statusBox = document.querySelector(".status");
const forecastBox = document.querySelector(".forecast");
const themeToggle = document.getElementById("themeToggle");

// 🌍 Fetch weather by city
async function fetchWeather(city) {
  try {
    statusBox.textContent = "Loading...";
    statusBox.style.display = "block";

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    displayWeather(data);
    fetchForecast(city);
  } catch (error) {
    statusBox.textContent = error.message;
  }
}

// 📊 Display current weather
function displayWeather(data) {
  statusBox.style.display = "none";
  weatherCard.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>${new Date().toLocaleDateString()}</p>
      </div>
      <div class="temp-group">${Math.round(data.main.temp)}°C</div>
      <p class="desc">${data.weather[0].description}</p>
      <ul class="metrics">
        <li>💧 Humidity: ${data.main.humidity}%</li>
        <li>🌬 Wind: ${data.wind.speed} m/s</li>
      </ul>
    </div>
  `;

  // 🎨 Apply background based on weather + time
  setBackground(data);
}

// 🌦️ Fetch 5-day forecast
async function fetchForecast(city) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
  );
  const data = await res.json();

  const daily = {};
  data.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!daily[date]) {
      daily[date] = item;
    }
  });

  forecastBox.innerHTML = `
    <h3>5-Day Forecast</h3>
    <div class="forecast-grid">
      ${Object.values(daily)
        .slice(0, 5)
        .map(
          (day) => `
        <div class="day">
          <p>${new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
          })}</p>
          <p>${Math.round(day.main.temp)}°C</p>
          <p>${day.weather[0].main}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// 🎨 Change background dynamically
function setBackground(data) {
  const weather = data.weather[0].main.toLowerCase();
  const currentHour = new Date().getHours();
  const body = document.body;

  // Remove old classes
  body.classList.remove("sunny", "cloudy", "rainy", "snowy", "stormy", "day", "night");

  // Apply weather class
  if (weather.includes("clear")) body.classList.add("sunny");
  else if (weather.includes("cloud")) body.classList.add("cloudy");
  else if (weather.includes("rain")) body.classList.add("rainy");
  else if (weather.includes("snow")) body.classList.add("snowy");
  else if (weather.includes("storm") || weather.includes("thunder"))
    body.classList.add("stormy");

  // Apply day/night overlay
  if (currentHour >= 6 && currentHour < 18) {
    body.classList.add("day");
  } else {
    body.classList.add("night");
  }
}

// 🔄 Search form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = searchInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// 🌙 Dark/Light theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// 🌍 Default city on load
fetchWeather("Lagos");
