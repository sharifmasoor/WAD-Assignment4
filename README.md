# Al Karam Kebab - Assignment 4

## Assignment 4: what was added

- **Database (MongoDB Atlas):** collections `products` (menu), `orders` (checkout) and `assistant_logs` (AI chats). The menu is no longer a hardcoded array; `menu.js` loads it from `/api/products`.
- **AI agent (Google Gemini):** the AI Food Assistant page sends the customer's request to `/api/assistant`. The server loads the real menu from MongoDB, sends it with a strict system prompt to Gemini, validates the JSON answer and returns only items that exist on the menu.
- **Orders and cart:** the cart is saved in the browser (localStorage), so the Menu page and the AI Assistant page share one cart. Place Order sends it to `/api/orders`, which validates the data and recalculates the prices from the database before saving.
- **Backend:** Vercel serverless functions in `api/` (Node.js). Secrets are environment variables, never in the code.
- **Deployment:** Vercel (see below). `PROMPTS.md` lists every AI prompt used.

### Setup and run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGODB_URI`, `GEMINI_API_KEY` and `GEMINI_MODEL` (`MONGODB_DB` stays `alkaram`).
3. `npm run seed` (loads the 12 menu items into MongoDB, run once).
4. `npx vercel dev`, then open http://localhost:3000. Live Server will NOT work because it has no `/api`.
   On Windows, turn on Developer Mode first (Settings > System > For developers), otherwise `vercel dev` fails with `EPERM ... symlink`.

### Deploy
Push to GitHub, import the repo in Vercel, add the same four environment variables in Project Settings > Environment Variables, then deploy and test the live URL.

### API routes
| Route | Method | What it does |
|---|---|---|
| `/api/products` | GET | Returns the menu from MongoDB |
| `/api/orders` | POST | Validates and saves an order |
| `/api/assistant` | POST | Asks Gemini for suggestions from the real menu and saves the chat |

---

## Assignment 3 notes (kept for reference)

## Project Description

Al Karam Kebab is a three-page restaurant website (Home, Menu, AI Food Assistant). In Assignment 3 the original Assignment 2 website was upgraded with JavaScript: a shared dynamic navbar and footer, dynamically generated menu cards, category filtering, search, sorting, an Add to Cart order summary, custom lazy loading, and three individual form-validation pages.

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript (external files only, syllabus up to Section 10.1: arrays, DOM, events, `.map()`, `.forEach()`, `.filter()`, `.sort()`, `.find()`, `.reduce()`, regular expressions)
- `localStorage` (theme preference)
- VS Code + Live Server (testing), Git/GitHub (version control), Vercel (deployment)

## Implemented Features

### Part 1: Dynamic rendering, shared layout, lazy loading
- Menu products are stored in a JavaScript array of objects (`id, name, category, price, image, description`, plus an optional `badge`) and rendered with `createElement()`, `appendChild()`, `textContent` and `dataset`.
- One shared `index.js` creates the **navbar and footer** for all three pages, highlights the active page, and provides a **hamburger menu** (`classList.toggle/add/remove`, closes after a link click).
- **Custom lazy loading** with `data-src`, the `scroll` event and the `resize` event. Home page has a Food Gallery section and a live "images loaded" counter.

### Part 2: Array functions and events (Menu page)
- Category filter with `.filter()`, live search, and a "No products found" message.
- Sorting with `.sort()`: Price Low to High, Price High to Low, Name A to Z (the original array is never changed).
- Event delegation: one click listener on the product grid, `.find()` to locate the product, quantity update for repeated items, `.reduce()` for total items and total price, live order summary.

### Part 3: Individual form validation (`formValidation/`)
| Member | Form | Files |
|---|---|---|
| Member 1 | Customer Registration | `006_Sharif.html/.css/.js` |
| Member 2 | Food Order | `064_Shukria.html/.css/.js` |
| Member 3 | Delivery Information | `007_Mehmood.html/.css/.js` |

All three use: submit event with `e.preventDefault()`, focus / blur / change listeners, empty-field checks, radio / checkbox / select checks, numeric limits, 3 regular expressions each with `.test()`, email and phone validation, CSS error/valid classes, and `alert()` warnings.

### Part 4: Directory structure
Follows the mandatory structure below.

## Folder Structure

```
Assignment4/
├── api/                   (products.js, orders.js, assistant.js)
├── lib/                   (db.js, products.js)
├── scripts/               (seed.js)
├── assets/
│   └── images/            (all website images)
├── bonuses/
│   ├── 006_Sharif_bonus.html
│   ├── 006_Sharif_bonus.css
│   └── 006_Sharif_bonus.js
├── formValidation/
│   ├── 006_Sharif.html / .css / .js
│   ├── 064_Shukria.html / .css / .js
│   └── 007_Mehmood.html / .css / .js
├── pages/
│   ├── html/  (menu.html, assistant.html)
│   ├── css/   (menu.css, assistant.css)
│   └── js/    (menu.js, assistant.js)
├── index.html
├── index.css
├── index.js
├── package.json
├── .env.example
├── PROMPTS.md
└── README.md
```

How shared code is loaded: `index.html` uses `<script src="index.js" defer>`; the pages in `pages/html/` use `<script src="../../index.js" defer>` followed by their own script. Each page sets `data-page` and `data-root` on `<body>` so `index.js` knows which link is active and how to build correct relative paths.

## Group Member Details

| | Name | Roll No. |
|---|---|---|
| Member 1 | Sharif | 006 |
| Member 2 | Shukria | 064 |
| Member 3 | Mehmood | 007 |

Group Leader: Sharif

## Individual Member Contributions

- **Member 1 (Sharif, 006):** project organisation, shared navbar/footer, hamburger menu, shared `index.js`, README, GitHub/Vercel coordination, Customer Registration form validation, Bonus 2 (theme saved in `localStorage`), Bonus 3 (Bill Splitter).
- **Member 2 (Shukria, 064):** product array, dynamic rendering, filter, search, sort, no-results message, Food Order form validation.
- **Member 3 (Mehmood, 007):** lazy loading, scroll/resize events, event delegation, `.find()`, Add to Cart, `.reduce()`, live cart summary, Delivery Information form validation.


## GitHub Repository Links

| Member | Link |
|---|---|
| Member 1 |sharif : https://github.com/sharifmasoor/WAD.git |
| Member 2 | shukria: https://github.com/shukriafarzan34-a11y/WAD-Practice
| Member 3 | sayed mehmood: https://github.com/sayed-mehmood-07/WAD_324.git

## Vercel Deployment Links

| Member | Link |
|---|---|
| Member 1 | sharif: https://wad-assignment3-one.vercel.app
| Member 2 | shukria: ahttps://wad-practice-assignment3.vercel.app
| Member 3 | sayed mehmood: https://wad324-assignment3.vercel.app

## Bonus Implementations

- **Bonus 1 (GitHub collaboration):** Not attempted.
- **Bonus 2 (localStorage):** Completed. The dark/light theme choice is saved with `localStorage.setItem()` and read back with `localStorage.getItem()` on every page (`index.js`).
- **Bonus 3 (individual feature):** Member 1: `bonuses/006_Sharif_bonus.*` (Bill Splitter). Members 2 and 3: Not attempted.

## How to Run Locally

Open the `Assignment3` folder in VS Code and use **Live Server** on `index.html`.
