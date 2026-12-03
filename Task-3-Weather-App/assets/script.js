const API_KEY = '360ef5796be0b4b174698a675f4f13d6';

const cityForm = document.getElementById('cityForm');
const cityInput = document.getElementById('cityInput');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const weatherContent = document.getElementById('weatherContent');
const weatherPlaceholder = document.getElementById('weatherPlaceholder');
const telemetry = document.getElementById('telemetry');
const forecastSection = document.getElementById('forecastSection');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const feelsLike = document.getElementById('feelsLike');
const weatherIcon = document.getElementById('weatherIcon');
const humidityValue = document.getElementById('humidityValue');
const windValue = document.getElementById('windValue');
const pressureValue = document.getElementById('pressureValue');

function setBackground(data) {
    const main = data.weather[0].main;
    const icon = data.weather[0].icon;
    const isNight = icon.endsWith('n');

    document.body.classList.remove('weather-clear', 'weather-rain', 'weather-clouds', 'weather-night');

    if (isNight) {
        document.body.classList.add('weather-night');
    } else if (main === 'Clear') {
        document.body.classList.add('weather-clear');
    } else if (main === 'Rain' || main === 'Drizzle' || main === 'Thunderstorm') {
        document.body.classList.add('weather-rain');
    } else if (main === 'Clouds') {
        document.body.classList.add('weather-clouds');
    }
}

function displayWeather(data) {
    cityName.textContent = data.name + ', ' + data.sys.country;
    temperature.textContent = Math.round(data.main.temp) + '°C';
    condition.textContent = data.weather[0].description;
    feelsLike.textContent = 'Feels like ' + Math.round(data.main.feels_like) + '°C';
    weatherIcon.src = 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '@2x.png';
    weatherIcon.alt = data.weather[0].description;

    humidityValue.textContent = data.main.humidity + '%';
    windValue.textContent = data.wind.speed + ' m/s';
    pressureValue.textContent = data.main.pressure + ' hPa';

    weatherPlaceholder.hidden = true;
    errorMessage.hidden = true;
    weatherContent.hidden = false;
    telemetry.hidden = false;
    setBackground(data);
}

async function fetchWeather(city) {
    loading.hidden = false;
    errorMessage.hidden = true;
    weatherContent.hidden = true;
    telemetry.hidden = true;
    forecastSection.hidden = true;

    try {
        const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + encodeURIComponent(city) + '&appid=' + API_KEY + '&units=metric';
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Check the spelling and try again.');
            }
            throw new Error('Something went wrong. Please try again.');
        }

        const data = await response.json();
        displayWeather(data);
        fetchForecast(city);
    } catch (error) {
        errorMessage.textContent = error.message === 'Failed to fetch'
            ? 'No internet connection. Check your connection and try again.'
            : error.message;
        errorMessage.hidden = false;
        weatherPlaceholder.hidden = true;
    } finally {
        loading.hidden = true;
    }
}

cityForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;
    fetchWeather(city);
});

const forecastList = document.getElementById('forecastList');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');

async function fetchForecast(city) {
    try {
        const url = 'https://api.openweathermap.org/data/2.5/forecast?q=' + encodeURIComponent(city) + '&appid=' + API_KEY + '&units=metric';
        const response = await fetch(url);
        if (!response.ok) return;

        const data = await response.json();

        const daily = data.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5);

        forecastList.innerHTML = daily.map(function (day) {
            const dayName = new Date(day.dt_txt).toLocaleDateString('en-GB', { weekday: 'short' });
            return `
            <div class="forecast-card">
                <p class="forecast-day">${dayName}</p>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="${day.weather[0].description}" width="60" height="60">
                <p class="forecast-temp">${Math.round(day.main.temp)}°C</p>
                <p class="forecast-condition">${day.weather[0].description}</p>
            </div>`;
        }).join('');

        forecastSection.hidden = false;
    } catch (error) {
        forecastSection.hidden = true;
    }
}

if (localStorage.getItem('weather-theme') === 'light') {
    document.documentElement.classList.add('light');
}

themeToggle.addEventListener('click', function () {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('weather-theme', isLight ? 'light' : 'dark');
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
});

window.addEventListener('scroll', function () {
    backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('year').textContent = new Date().getFullYear();