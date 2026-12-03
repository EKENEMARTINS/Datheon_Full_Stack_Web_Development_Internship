# Task 4 — E-Commerce Product Catalog & Interactive Shopping Cart

A modern e-commerce storefront built as part of the Datheon Full Stack Web Development Internship. Product data comes live from the FakeStoreAPI, and the shopping cart is a persistent slide-out drawer with quantity controls and full price calculations.

**Task:** Datheon Full Stack Web Development Internship — Task 4, E-Commerce Product Catalog & Interactive Shopping Cart
**Internship:** 4 weeks, 100% remote, starting 11 November 2026
**Credential ID:** `DT-2026-8NY18`
**Stack:** HTML5, CSS3, JavaScript (ES6+), Fetch API, FakeStoreAPI

**Live site:** to be added after deployment on GitHub Pages.
Once deployed from the Datheon internship repository, it will be:
`https://EKENEMARTINS.github.io/Datheon_Full_Stack_Web_Development_Internship/Task-4-E-Commerce-Catalog/`

## What it does

- **Hero section** — “Everything you need. One shop.”, with a “Free shipping over $50” pill, Shop now and Browse categories buttons, and shop stats. Left-aligned on desktop, centred on mobile
- **Live product catalog** — 20 real products fetched from `https://fakestoreapi.com/products`, no API key needed
- **Product cards** — image, title, category, star rating with review count, price, and a badge (★ Bestseller for ratings of 4.5+, otherwise New)
- **Category filtering** — All, Electronics, Jewelry, Clothing (Clothing covers both men's and women's clothing from the API)
- **Product search** — filters by title as you type, combined with the category filter
- **Slide-out cart drawer** — opens from the right, with a dimmed overlay behind it
- **Cart badge counter** on the navbar, showing the total quantity in the cart
- **Quantity controls** — increment / decrement per item, remove an item, and a line is removed when its quantity hits 0
- **Empty cart state** — a cart icon with “Your cart is empty.” and a hint to browse the shop
- **Cart calculations** — subtotal, shipping (free on $50 or more, otherwise $5.00), tax at 8%, and total
- **Persistent cart** — saved in localStorage as `emo-shop-cart`, so it survives a reload
- **Simulated checkout modal** — shows the item count and total, confirms with an order number (for example `EMO-123456`), and empties the cart. No payment is taken and no order is really placed
- **Task 1 features built in** — sticky header, light / dark mode toggle (saved as `shop-theme`), mobile menu, site search, glassy hover on buttons and cards, back-to-top button (appears after 400px), footer, loading spinner and error handling
- **"Back to portfolio" link in the footer**, linking to the Task 1 portfolio
- **Mobile responsive** — the product grid is a responsive auto-fill grid that drops to a single column on small screens, the drawer takes 90% of the screen, and the navigation becomes a menu icon

## Datheon internship projects

All four tasks from the Datheon internship, in one place. This store is Task 4. The Task 1 portfolio links here from its Projects section, and this store links back to it from its footer.

1. **Task 1 — Personal Developer Portfolio** — a responsive single-page portfolio with a theme toggle, site search, skills, projects, experience and contact. — [Task-1-Developer-Portfolio/](../Task-1-Developer-Portfolio/)
2. **Task 2 — Dynamic Task Manager & Productivity Tracker** — create, edit, filter and track daily tasks, with categories, due dates, drag-and-drop reordering and progress stats, saved in the browser. — [Task-2-Dynamic-Task-Manager/](../Task-2-Dynamic-Task-Manager/)
3. **Task 3 — Real-Time Weather Forecast & Climate Telemetry App** — search any city for live weather: current conditions, humidity, wind, pressure and a 5-day forecast, from the OpenWeatherMap API. — [Task-3-Weather-App/](../Task-3-Weather-App/)
4. **Task 4 — E-Commerce Product Catalog & Interactive Shopping Cart** — this store. Live products, category filtering, search and a slide-out cart with shipping, tax and a simulated checkout.

## Project structure

```text
Task-4-E-Commerce-Catalog/
├── index.html
├── README.md
└── assets/
    ├── styles.css
    ├── script.js
    └── shop-logo.webp
```

- `index.html` — the store: sticky header with logo, theme toggle and cart button, hero, search and category filters, product grid, cart drawer, checkout modal, footer
- `assets/styles.css` — all styling, including the CSS Grid product layout, the slide-out drawer, and a `[hidden] { display: none !important; }` rule so hidden sections can never be shown by a display rule
- `assets/script.js` — all logic: `async / await` Fetch to FakeStoreAPI, cards built with `Array.map()`, category and search filtering, and the four cart actions `addToCart()`, `removeFromCart()`, `updateQuantity()` and `calculateTotal()`
- `assets/shop-logo.webp` — the EMO + shopping-bag logo, used as the favicon and the header logo

## How the cart math works

- Subtotal = the sum of `price × quantity` for every item in the cart
- Shipping = $0 when the cart is empty, free when the subtotal is $50 or more, otherwise $5.00
- Tax = 8% of the subtotal
- Total = subtotal + shipping + tax

All prices are shown with 2 decimals, for example `$109.95`.

## Run locally

1. Download or clone this repository.
2. Open the `Task-4-E-Commerce-Catalog` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension. To test the links to the other tasks, open the whole repository folder in Live Server, not this folder on its own.

No build step, server or API key is required. You do need an internet connection, for the FakeStoreAPI and the product images.

## Links

- GitHub: [github.com/EKENEMARTINS](https://github.com/EKENEMARTINS)
- LinkedIn: [linkedin.com/in/ekene-martins-okoro-41a51b383](https://www.linkedin.com/in/ekene-martins-okoro-41a51b383)
- Email: [ekene.martins.okoro@gmail.com](mailto:ekene.martins.okoro@gmail.com)
- WhatsApp: [wa.me/233593368400](https://wa.me/233593368400)
- Datheon: [datheon.in/training/catalog/full-stack-web-development-internship](https://www.datheon.in/training/catalog/full-stack-web-development-internship)
- Datheon verify: [datheon.in/verify](https://datheon.in/verify)
