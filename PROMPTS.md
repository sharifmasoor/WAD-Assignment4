# AI prompts used in Assignment 4

Every prompt sent to an AI tool while building this project, in order.
Tool for all rows: Claude (Anthropic). Check each row and add any prompt that is missing.

| # | Prompt (summary or exact words) | What I did with the answer |
|---|---------------------------------|----------------------------|
| 1 | "what the instuctor want let me guide step by step" (with the A4 assignment PDF) | Learned the A4 requirements and the step-by-step plan |
| 2 | Uploaded Assignment3.zip so Claude could review the project | Got a plan for where MongoDB and the AI agent fit |
| 3 | Chose Google AI Studio (Gemini) for the AI agent and Sharif's repo as the main repo | Got the Atlas and Gemini setup steps |
| 4 | "i just created WAD-Assignment4 repo ... send me complete A4 file" | Received the A4 project (api/, lib/, scripts/, updated pages) |
| 5 | Asked how to move the project out of OneDrive and connect it to the empty GitHub repo | Moved it to C:\WAD-Assignment4 and set the git remote |
| 6 | Asked where to put the real values in .env and how to find the Gemini model name | Listed the models with a Node command and chose a flash model |
| 7 | Pasted the `npm run seed` and `vercel dev` errors (`.env.local not found`, `EPERM symlink`) | Fixed the seed script path and turned on Windows Developer Mode |
| 8 | "i wanna to update this where ask ai assistant key came inside the white box and also when something found we add directly here to the cart" | Added the in-box send button, Add to Cart buttons and a shared saved cart |
| 9 | Uploaded the project zip and asked to remove unnecessary files | Removed unused CSS, cleaned config files and updated the README |

## Files written or changed with AI help

- Backend: `api/products.js`, `api/orders.js`, `api/assistant.js`, `lib/db.js`, `lib/products.js`, `scripts/seed.js`
- Frontend: `pages/js/menu.js` (load from API, saved cart, checkout), `pages/js/assistant.js`, `pages/html/assistant.html`, `pages/html/menu.html`, `pages/css/assistant.css`, `pages/css/menu.css`
- Config and docs: `package.json`, `.gitignore`, `.env.example`, `README.md`

I must be able to explain every one of these files.
