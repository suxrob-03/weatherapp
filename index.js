let form = document.getElementById("form");
let search = document.getElementById("search");
let main = document.getElementById("main");
let check = document.getElementById("check");

const API_key = "c1dbb256d6779a4d0a3eb2abfb88d8c3";

async function GetWeather(city) {
  await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}`
  )
    .then((data) => data.json())
    .then((data) => {
      addWeathertoPage(data);
    });
}

function addWeathertoPage(data) {
  const temp = TempHisobla(data.main.temp);
  const img = data.weather[0].icon;
  const description = data.weather[0].description;
  const humidity = data.main.humidity;

  const weather = document.createElement("div");

  weather.classList.add("weather");

  weather.innerHTML = `
  <div class= 'info'>  
  <h2>Area: <span>${data.name}</span></h2>
  <h2>Temperature: <span>${temp}°C</span></h2>
  <h2>Description: <span>${description}</span></h2>
  <h2>Humidity: <span>${humidity}%</span></h2>
  <h2>Wind: <span>${data.wind.speed} m/s </sapn></h2>
  </div>

  <div  class ='description'>
  <img src="http://openweathermap.org/img/wn/${img}@2x.png" >
  <img src="http://openweathermap.org/img/wn/${img}@2x.png" >

  </div>

`;

  main.innerHTML = "";
  main.appendChild(weather);
}

function TempHisobla(K) {
  return Math.floor(K - 273.15);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = search.value;
  if (city) {
    GetWeather(city);
  }
});

//
check.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = search.value;
  if (city) {
    GetWeather(city);
  }
});

////////////////////////////////////////////

let time = document.querySelector("time");

// function showTime

Update();

setInterval(Update, 1000);

function Update() {
  let date = new Date();
  time.textContent = formatTime(date);

  function formatTime(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    hours = formatZeroes(hours);
    minutes = formatZeroes(minutes);

    return `${hours}:${minutes}`;
  }
  function formatZeroes(time) {
    time = time.toString();
    return time.length < 2 ? "0" + time : time;
  }
}
