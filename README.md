# Al Karam Kebab – AI-Powered Website
## Web Application Development – Assignment 4

### 1. Project Overview

Al Karam Kebab is an AI-powered restaurant website developed as a continuation of Web Application Development Assignments 1, 2 and 3.

The website allows customers to explore food products, view menu items, receive AI-powered food recommendations and place orders.

The project uses HTML, CSS, JavaScript, Node.js, MongoDB Atlas and Google Gemini AI. It is deployed on Vercel.

### 2. Assignment 4 Requirements

The following components have been implemented:

- **Fully Functional Website:** HTML, CSS and JavaScript are used to create interactive and responsive website pages.
- **AI Agent Integration:** Google Gemini provides food recommendations based on the actual restaurant menu.
- **Database Integration:** MongoDB Atlas stores menu products, customer orders and AI assistant logs.
- **Deployment:** The application is deployed on Vercel.
- **AI Documentation:** The prompts used during development are documented in `PROMPTS.md`.

### 3. Main Website Features

#### Home Page
- Restaurant introduction.
- Popular food items.
- Food images and navigation.
- Shared navbar and footer.
- Dark and light mode.

#### Menu Page
- Products loaded dynamically from MongoDB through an API.
- Food categories.
- Product images, descriptions and prices.
- Add to Cart functionality.
- Shared cart using browser localStorage.
- Order placement.

#### AI Food Assistant
- Customers can ask for food recommendations.
- Gemini AI receives the customer's request.
- The assistant uses the actual restaurant menu from MongoDB.
- Recommendations are validated against available menu products.
- Customers can add suggested food items to the shared cart.

#### Order System
- Customers can submit their cart as an order.
- Backend validates order information.
- Product prices are recalculated using database information.
- Orders are saved in MongoDB Atlas.

### 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website styling and layout |
| JavaScript | Dynamic content and interactions |
| Node.js | Backend runtime |
| MongoDB Atlas | Cloud database |
| MongoDB Node.js Driver | Database connection |
| Google Gemini AI | AI food recommendations |
| Vercel | Hosting and serverless API deployment |
| Git and GitHub | Version control and project hosting |
| VS Code | Development environment |

### 5. Database Structure

The project uses MongoDB Atlas.

Database name: `alkaram`

Main collections:

| Collection | Purpose |
|---|---|
| products | Stores restaurant menu items |
| orders | Stores customer orders |
| assistant_logs | Stores AI assistant conversations |

The menu products are loaded from MongoDB instead of relying on a hardcoded frontend array.

### 6. Backend API Routes

The backend uses Vercel serverless functions located in the `api/` directory.

| API Route | Method | Purpose |
|---|---|---|
| `/api/products` | GET | Retrieves menu products from MongoDB |
| `/api/orders` | POST | Validates and saves customer orders |
| `/api/assistant` | POST | Processes AI food requests and saves assistant logs |

### 7. Project Folder Structure

```text
WAD-Assignment4/
│
├── api/
│   ├── assistant.js
│   ├── orders.js
│   └── products.js
│
├── lib/
│   ├── db.js
│   └── products.js
│
├── scripts/
│   └── seed.js
│
├── assets/
│   └── images/
│
├── pages/
│   ├── html/
│   │   ├── assistant.html
│   │   └── menu.html
│   │
│   ├── css/
│   │   ├── assistant.css
│   │   └── menu.css
│   │
│   └── js/
│       ├── assistant.js
│       └── menu.js
│
├── bonuses/
├── formValidation/
│
├── index.html
├── index.css
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
├── PROMPTS.md
└── README.md
```

### 8. Environment Variables

The project uses environment variables to protect sensitive information.

Required variables:

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=alkaram
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

**Important:** Never upload the actual `.env` file or API credentials to GitHub.

The `.env.example` file contains the required variable names without exposing actual secrets.

### 9. How to Run the Project Locally

**Step 1:** Clone the GitHub repository.

```bash
git clone https://github.com/sharifmasoor/WAD-Assignment4.git
```

**Step 2:** Open the project folder.

```bash
cd WAD-Assignment4
```

**Step 3:** Install dependencies.

```bash
npm install
```

**Step 4:** Create a `.env` file using `.env.example` and add your own credentials.

**Step 5:** Seed the database if the products have not already been added.

```bash
npm run seed
```

Run the seed command only when required to avoid unnecessary duplicate data.

**Step 6:** Start the local Vercel development server.

```bash
npx vercel dev
```

**Step 7:** Open the website:

```text
http://localhost:3000
```

Note: Live Server alone cannot run the backend API routes.

### 10. Deployment on Vercel

The project is deployed using Vercel and connected to its GitHub repository.

Deployment procedure:

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Test the website, AI assistant and database operations.

**Live Website:** Add your actual Vercel deployment URL here.

**GitHub Repository:**
https://github.com/sharifmasoor/WAD-Assignment4
**LIVE LINK**
https://wad-assignment4-38on.vercel.app

### 11. Assignment 3 – Previous Implementations

The following features were developed in the previous assignment and retained in Assignment 4.

- Dynamic navbar and footer.
- Hamburger navigation menu.
- Dynamic menu rendering.
- Category filtering.
- Product searching and sorting.
- Add to Cart functionality.
- Custom lazy loading.
- Individual form validation pages.
- Dark/light theme using localStorage.
- Array functions including `map()`, `filter()`, `sort()`, `find()` and `reduce()`.

### 12. Group Members and Contributions

| Member | Roll No. | Main Contribution |
|---|---|---|
| Sharif | 006 | Project organization, shared layout, Customer Registration validation, bonuses and GitHub/Vercel coordination |
| Shukria | 064 | Product rendering, filtering, searching, sorting and Food Order validation |
| Mehmood | 007 | Lazy loading, event delegation, cart functionality and Delivery Information validation |

Group Leader: Sharif

### 13. Previous Group Repository Links

These links are retained for Assignment 3 reference.

- Sharif: https://github.com/sharifmasoor/WAD
- Shukria: https://github.com/shukriafarzan34-a11y/WAD-Practice
- Mehmood: https://github.com/sayed-mehmood-07/WAD_324

### 14. Bonus Implementations

- Bonus 1 – GitHub Collaboration: Not attempted.
- Bonus 2 – localStorage: Completed. Theme preference is saved and retrieved using localStorage.
- Bonus 3 – Individual Feature: Sharif implemented a Bill Splitter.

### 15. AI Assistance and Documentation

AI tools were used during development to assist with project planning, backend integration, frontend improvements, debugging and documentation.

The project developer is responsible for understanding the code and explaining its functionality.

The development prompts are documented in `PROMPTS.md`.

---

**Project:** Al Karam Kebab – AI-Powered Website  
**Course:** Web Application Development  
**Assignment:** 4  
**Group Leader:** Sharif (006)