const BASE_URL = "http://api.weatherapi.com/v1";
const API_KEY = "0ab9d5d09955462e9d5160243251809";

const form = document.querySelector(".js-search-form");
const list = document.querySelector(".js-list");

// 	/forecast.json

form.addEventListener("submit", handlerSubmit);

function handlerSubmit(event) {
  event.preventDefault();
  const { city, days } = event.target.elements;

  serviceWeather(city.value, days.value)
    .then((data) => {
      console.log(data);
      list.innerHTML = createMarkup(data.forecast.forecastday);
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => event.target.reset());
}

function serviceWeather(city = "", days = 1) {
  const params = new URLSearchParams({
    key: API_KEY,
    q: city,
    days,
    lang: "uk",
  });

  return fetch(`${BASE_URL}/forecast.json?${params}`).then((res) => {
    if (!res.ok) {
      throw new Error(res.statusText);
    }
    return res.json();
  });
}

function createMarkup(arr) {
  return arr
    .map(
      ({
        date,
        day: {
          avgtemp_c,
          condition: { icon, text },
        },
      }) => `<li class="weather-card">
  <img src="${icon}" alt="${text}" class="weather-icon" />
  <h3 class="weather-date">${date}</h3>
  <h2 class="weather-text">${text}</h2>
  <h3 class="weather-temperature">${avgtemp_c}</h3>
</li>`
    )
    .join("");
}
