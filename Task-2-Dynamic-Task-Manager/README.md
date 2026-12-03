# Task 2 — Dynamic Task Manager & Productivity Tracker

An interactive task management application with browser localStorage persistence, built as part of the Datheon Full Stack Web Development Internship.

**Task:** Datheon Full Stack Web Development Internship — Task 2, Dynamic Task Manager & Productivity Tracker
**Internship:** 4 weeks, 100% remote, starting 11 November 2026
**Credential ID:** `DT-2026-8NY18`

**Live site:** to be added after deployment on GitHub Pages.
Once deployed from the Datheon internship repository, it will be:
`https://EKENEMARTINS.github.io/Datheon_Full_Stack_Web_Development_Internship/Task-2-Dynamic-Task-Manager/`

## What it does

- **Create** a task with a title, category and due date
- **Read** your tasks in a clean list, with today's date and progress stats at the top
- **Update** a task — tick it complete, or edit its title
- **Delete** a single task, or clear all completed tasks at once
- **Filter** by All / Active / Completed
- **Search** tasks by title, as you type
- **Reorder** tasks by dragging and dropping them in the list
- **Save automatically** in the browser with localStorage — tasks survive a page reload, with no server and no account needed

## Categories

- Work
- Personal
- Study

## Progress stats

The header shows, live as you work:

- Total tasks
- Active tasks
- Completed tasks
- % complete, with a progress bar

Overdue tasks (past their due date and not yet complete) are shown in red. Ticking a task complete plays a short pop animation.

## Extra features

- Dark/light theme toggle, saved in the browser (`task-theme` in localStorage)
- Back-to-top button (appears after 400px)
- Glassy hover on buttons
- "Back to portfolio" link in the footer, linking to the Task 1 portfolio

## Datheon internship projects

All four tasks from the Datheon internship, in one place. This app is Task 2. The Task 1 portfolio links here from its Projects section, and this app links back to it from its footer.

1. **Task 1 — Personal Developer Portfolio** — a responsive single-page portfolio with a theme toggle, site search, skills, projects, experience and contact. — [Task-1-Developer-Portfolio/](../Task-1-Developer-Portfolio/)
2. **Task 2 — Dynamic Task Manager & Productivity Tracker** — this app. Create, edit, filter and track daily tasks, with categories, due dates, drag-and-drop reordering and progress stats, saved in the browser.
3. **Task 3 — Real-Time Weather Forecast & Climate Telemetry App** — search any city for live weather: current conditions, humidity, wind, pressure and a 5-day forecast, from the OpenWeatherMap API. — [Task-3-Weather-App/](../Task-3-Weather-App/)
4. **Task 4 — E-Commerce Product Catalog & Interactive Shopping Cart** — a storefront with live products, category filtering, search and a slide-out cart with shipping, tax and a simulated checkout. — [Task-4-E-Commerce-Catalog/](../Task-4-E-Commerce-Catalog/)

## Project structure

```text
Task-2-Dynamic-Task-Manager/
├── index.html
├── README.md
└── assets/
    ├── styles.css
    ├── script.js
    └── task-logo.webp
```

- `index.html` — the app: header and stats, add-task form, filters and search, task list
- `assets/styles.css` — all styling, in the same colours as the Task 1 portfolio
- `assets/script.js` — all logic: CRUD, filters, search, drag-and-drop, stats and localStorage, using `saveToLocalStorage()` and `loadFromLocalStorage()`
- `assets/task-logo.webp` — the EMO + checkmark logo, used as the favicon and the header logo

## How data is stored

Tasks are saved in the browser's localStorage under the key `ekene-tasks`. Each task is stored as:

```json
{
  "id": "1763832000000",
  "title": "Finish Task 2 README",
  "category": "Work",
  "dueDate": "2026-11-23",
  "completed": false
}
```

Clearing your browser data for this site will delete your tasks. There is no server copy.

## Run locally

1. Download or clone this repository.
2. Open the `Task-2-Dynamic-Task-Manager` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension. To test the links to the other tasks, open the whole repository folder in Live Server, not this folder on its own.

No build step, package installation or server is required.

## Links

- GitHub: [EKENEMARTINS](https://github.com/EKENEMARTINS)
- LinkedIn: [Ekene Martins Okoro](https://www.linkedin.com/in/ekene-martins-okoro-41a51b383)
- Email: [ekene.martins.okoro@gmail.com](mailto:ekene.martins.okoro@gmail.com)
- WhatsApp: [Chat on WhatsApp](https://wa.me/233593368400)
- Datheon: [Full Stack Web Development Internship](https://www.datheon.in/training/catalog/full-stack-web-development-internship)
- Datheon verify: [Verify credential](https://datheon.in/verify)
