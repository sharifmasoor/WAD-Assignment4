# AI Prompts Used – Assignment 4

## 1. Introduction

This document records the AI assistance used during the development of the Al Karam Kebab Assignment 4 project.

AI tools were used for project planning, code generation, debugging, database integration, AI agent integration, frontend improvements and deployment guidance.

The prompts below are summaries of the development conversations. Where the original wording is available, it is retained. Summaries are identified honestly rather than presented as exact quotations.

## 2. AI Tools Used

| AI Tool | Purpose |
|---|---|
| Claude (Anthropic) | Project planning, code generation, debugging and development assistance |
| ChatGPT (OpenAI) | GitHub setup, deployment guidance and code explanations |
| Google Gemini | AI Food Assistant integrated into the website |

Note: Google Gemini is the AI model used by the website. It is separate from the AI tools used to develop the project.

## 3. Development Prompts and Activities

| # | AI Tool | Prompt or Activity | What I Did With the Answer |
|---|---|---|---|
| 1 | Claude | "what the instuctor want let me guide step by step" (Assignment 4 PDF provided) | Understood the assignment requirements and development plan. |
| 2 | Claude | Uploaded Assignment3.zip and requested a review of the existing project. | Received guidance about adding MongoDB and an AI agent to the existing website. |
| 3 | Claude | Discussed using Google AI Studio (Gemini) for the AI agent and the existing GitHub repository as the main project repository. | Planned the MongoDB Atlas and Gemini integration. |
| 4 | Claude | "i just created WAD-Assignment4 repo ... send me complete A4 file" | Received the Assignment 4 project files, including api/, lib/, scripts/ and updated frontend pages. |
| 5 | Claude | Asked how to move the project out of OneDrive and connect it to the empty GitHub repository. | Moved the project to C:\WAD-Assignment4 and configured Git. |
| 6 | Claude | Asked where to put the real values in .env and how to find the Gemini model name. | Configured environment variables and selected a Gemini model. |
| 7 | Claude | Provided npm run seed and vercel dev errors, including .env.local not found and EPERM symlink. | Fixed the seed script path and enabled Windows Developer Mode. |
| 8 | Claude | "i wanna to update this where ask ai assistant key came inside the white box and also when something found we add directly here to the cart" | Improved the assistant interface, Add to Cart functionality and shared cart. |
| 9 | Claude | Uploaded the project ZIP and requested removal of unnecessary files. | Cleaned unused files, configuration and README documentation. |
| 10 | ChatGPT | Asked for step-by-step guidance to complete Assignment 4 according to the provided assignment instructions. | Reviewed the requirements and identified remaining tasks. |
| 11 | ChatGPT | Asked how to protect .env and node_modules before uploading the project to a public GitHub repository. | Created and configured .gitignore. |
| 12 | ChatGPT | Asked for help committing and pushing the project to GitHub. | Uploaded the project to the WAD-Assignment4 repository. |
| 13 | ChatGPT | Asked for guidance on importing the GitHub repository into Vercel and configuring environment variables. | Configured MongoDB and Gemini environment variables. |
| 14 | ChatGPT | Asked for help deploying the website and testing the live features. | Successfully deployed the website on Vercel and tested its main functionality. |
| 15 | ChatGPT | Shared lib/db.js and requested a beginner-friendly explanation of the code. | Studied the MongoDB connection process and prepared for the viva. |

## 4. Files Written or Modified With AI Assistance

### Backend Files

- api/products.js – Retrieves products from MongoDB.
- api/orders.js – Validates and saves customer orders.
- api/assistant.js – Handles AI assistant requests.
- lib/db.js – Manages the MongoDB connection.
- lib/products.js – Handles product-related database operations.
- scripts/seed.js – Inserts initial menu products into MongoDB.

### Frontend Files

- pages/js/menu.js
- pages/js/assistant.js
- pages/html/menu.html
- pages/html/assistant.html
- pages/css/menu.css
- pages/css/assistant.css

### Configuration and Documentation Files

- package.json
- package-lock.json
- .gitignore
- .env.example
- README.md
- PROMPTS.md

## 5. How AI Assistance Was Used

AI assistance was used for:

1. Understanding the assignment requirements.
2. Planning the website architecture.
3. Creating backend API routes.
4. Connecting the website to MongoDB Atlas.
5. Integrating Google Gemini AI.
6. Improving the user interface.
7. Implementing cart and order functionality.
8. Fixing development and deployment errors.
9. Preparing project documentation.
10. Understanding code for the final viva.

## 6. Developer Responsibility

Although AI tools assisted with development, the project developer is responsible for understanding the implemented code.

The developer should be able to explain:

- HTML structure and CSS styling.
- JavaScript functions and events.
- Node.js and API routes.
- MongoDB connection and database operations.
- Gemini AI integration.
- Environment variables and security.
- GitHub and Vercel deployment.

**Declaration:** This document records the AI assistance used during project development. The summaries should be checked against the original conversations to ensure that no prompts or development activities are missing.

---

**Project:** Al Karam Kebab – AI-Powered Website  
**Course:** Web Application Development  
**Assignment:** 4  
**Group Leader:** Sharif (006)