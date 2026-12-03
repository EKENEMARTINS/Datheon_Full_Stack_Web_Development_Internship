# Task 3 — Real-Time Weather Forecast & Climate Telemetry App

A live weather telemetry application built as part of the Datheon Full Stack Web Development Internship. Search any global city to retrieve real-time weather metrics from the OpenWeatherMap API.

**Task:** Datheon Full Stack Web Development Internship — Task 3, Real-Time Weather Forecast & Climate Telemetry App
**Internship:** 4 weeks, 100% remote, starting 11 November 2026
**Credential ID:** `DT-2026-8NY18`
**Stack:** HTML5, CSS3, JavaScript (ES6+), Fetch API, OpenWeatherMap API

**Live site:** to be added after deployment on GitHub Pages.
Once deployed from the Datheon internship repository, it will be:
`https://EKENEMARTINS.github.io/Datheon_Full_Stack_Web_Development_Internship/Task-3-Weather-App/`

## What it does

- **Search any city** in the world for live weather
- **Current weather** — temperature, conditions (sunny, rainy, overcast) with a dynamic OpenWeatherMap icon, and feels-like temperature
- **Telemetry** — humidity, wind speed and atmospheric pressure
- **5-day forecast** — one card per day, built with `Array.map()`, with day name, icon and temperature
- **Loading spinner** while the API call is running
- **Error handling** — a clear message for unknown cities and for no internet connection, instead of a crash. The telemetry and forecast stay hidden until a search succeeds, and a failed search clears the old forecast
- **Background gradient** that changes with the weather: sunny, rainy, cloudy or nighttime
- **Light / dark mode toggle**, saved in the browser (`weather-theme` in localStorage)
- **Back to top button** (appears after 400px) and a footer, matching Tasks 1 and 2
- **"Back to portfolio" link in the footer**, linking to the Task 1 portfolio
- **Mobile responsive** — search, telemetry and forecast adapt to small screens

## Datheon internship projects

All four tasks from the Datheon internship, in one place. This app is Task 3. The Task 1 portfolio links here from its Projects section, and this app links back to it from its footer.

1. **Task 1 — Personal Developer Portfolio** — a responsive single-page portfolio with a theme toggle, site search, skills, projects, experience and contact. — [Task-1-Developer-Portfolio/](../Task-1-Developer-Portfolio/)
2. **Task 2 — Dynamic Task Manager & Productivity Tracker** — create, edit, filter and track daily tasks, with categories, due dates, drag-and-drop reordering and progress stats, saved in the browser. — [Task-2-Dynamic-Task-Manager/](../Task-2-Dynamic-Task-Manager/)
3. **Task 3 — Real-Time Weather Forecast & Climate Telemetry App** — this app. Search any city for live weather: current conditions, humidity, wind, pressure and a 5-day forecast, from the OpenWeatherMap API.
4. **Task 4 — E-Commerce Product Catalog & Interactive Shopping Cart** — a storefront with live products, category filtering, search and a slide-out cart with shipping, tax and a simulated checkout. — [Task-4-E-Commerce-Catalog/](../Task-4-E-Commerce-Catalog/)

## API key setup

This app needs a free OpenWeatherMap API key. The key is not included in this repository.

1. Create a free account at [https://home.openweathermap.org/users/sign_up](https://home.openweathermap.org/users/sign_up) (no card needed)
2. Go to **API keys** and copy your default key (a new key can take 10 minutes to 2 hours to activate)
3. Open `assets/script.js` and replace `'YOUR_API_KEY_HERE'` on the `API_KEY` line with your key:

```js
const API_KEY = 'your-key-here';
```

Do not share your key in chat or commit it to a public place other than your own copy of this project.

## Project structure

```text
Task-3-Weather-App/
├── index.html
├── README.md
└── assets/
    ├── styles.css
    ├── script.js
    └── weather-logo.webp
```

- `index.html` — the app: header with logo and theme toggle, city search, current weather card, telemetry cards, 5-day forecast, footer
- `assets/styles.css` — all styling, including the weather background gradients and Flexbox layouts
- `assets/script.js` — all logic: `async / await` Fetch calls to OpenWeatherMap, `try / catch` error handling, forecast built with `Array.map()`, background gradient, theme toggle and back to top
- `assets/weather-logo.webp` — the EMO + sun-and-cloud logo, used as the favicon and the header logo

## How it works

- Current weather: `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric`
- 5-day forecast: `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={key}&units=metric` — the forecast comes back every 3 hours, so the app keeps the midday entry for each day and takes the first 5
- Weather icons come from OpenWeatherMap: `https://openweathermap.org/img/wn/{icon}@2x.png`
- Temperatures are in Celsius (`units=metric`), wind in m/s, pressure in hPa

## Run locally

1. Download or clone this repository.
2. Add your OpenWeatherMap API key to `assets/script.js` as above.
3. Open the `Task-3-Weather-App` folder in VS Code.
4. Open `index.html` in a browser, or use the VS Code Live Server extension. To test the links to the other tasks, open the whole repository folder in Live Server, not this folder on its own.

No build step or server is required. You do need an internet connection, for the OpenWeatherMap API and the weather icons.

## Links

- GitHub: [github.com/EKENEMARTINS](https://github.com/EKENEMARTINS)
- LinkedIn: [linkedin.com/in/ekene-martins-okoro-41a51b383](https://www.linkedin.com/in/ekene-martins-okoro-41a51b383)
- Email: [ekene.martins.okoro@gmail.com](mailto:ekene.martins.okoro@gmail.com)
- WhatsApp: [wa.me/233593368400](https://wa.me/233593368400)
- Datheon: [datheon.in/training/catalog/full-stack-web-development-internship](https://www.datheon.in/training/catalog/full-stack-web-development-internship)
- Datheon verify: [datheon.in/verify](https://datheon.in/verify)
