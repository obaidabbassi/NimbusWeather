let loader = document.querySelector(".loader");

const city = document.querySelector("#input");

document.querySelector("#search-btn").onclick = function () {
  loader.style.display = "block";

  const city = document.querySelector("#input").value;
  if (!city) {
    loader.style.display = "none";
    return;
  }

  geocodeCity(city);
};

async function geocodeCity(city) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${city}`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.length > 0) {
    const { lat, lon } = data[0];
    console.log(`Coordinates of ${city}: ${lat}, ${lon}`);

    smart_weather(lat, lon);
    return { lat, lon };
  } else {
    console.log("City not found!");
    return null;
  }
}

async function smart_weather(lat, lon) {
  let API_key = "920c56af7028e673c5015cae7b43f81d";
  let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_key}&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
      loader.style.display = "none";
    alert("Something went wrong" + response.statusText);
    return;
  }

  loader.style.display = "none";

  const data = await response.json();

console.log(data)
  const description = data.weather[0].description.toLowerCase();

  // Select the element where you want to show the icon
  const iconElement = document.querySelector("#weather-icon");
  let icon;
  switch (description) {
    case "clear sky":
      icon = "☀️";
      break;

    case "few clouds":
    case "overcast clouds":
    case "scattered clouds":
    case "broken clouds":
    case "cloudy":
      icon = "☁️";
      break;

    case "shower rain":
    case "rain":
      case "moderate rain":
    case "light rain":
      icon = "🌧️";
      break;

    case "thunderstorm":
      icon = "⛈️";
      break;

      case "snow":
      case "light snow":
      icon = "❄️";
      break;

    case "mist":
      case"haze":
      case "smog":
            case "smoke":
    case "fog":
      icon = "🌫️";
      break;

    default:
     icon = "🌍"; 
  }

  let html = document.querySelector(".card-container");

  let design = `<div class="main-card">





<h1 id=weather-icon>${icon}</h1>









<h1 style="
  background: linear-gradient(to right, #149cf6, #ef437f);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
">
  ${data.name}
</h1>

<h2 style="color:black;">${data.weather[0].description}</h2>
<div class="card">

<h4><i class="wi wi-thermometer"></i> Temp: <span style="color:#E67E22">${data.main.temp} °C</span>  </h4>
<h4> <i class="wi wi-humidity"></i>Humidity: <span style="color:#3498DB"> ${data.main.humidity} %</span></h4>
<h4><i class="wi wi-thermometer-exterior"></i>
 Feels like : <span style="color:#F1C40F"> ${data.main.feels_like} °C</span></h4>
<h4><i class="wi wi-barometer"></i> Pressure: <span style="color:#547784"> ${data.main.pressure} mb</span></h4>
<h4><i class="wi wi-day-haze"></i>
 Visibility: <span style="color:#2ECC71"> ${data.visibility / 1000} Km</span></h4>
</div>


</div>`;

  html.innerHTML = design;
}
