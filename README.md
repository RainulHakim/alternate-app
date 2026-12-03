<div align="center">

# AlternAte

**Type or photograph any meal. AlternAte breaks down its nutrition, flags health risks and suggests three smarter swaps for your goal.**

[![CI](https://github.com/RainulHakim/alternate-app/actions/workflows/ci.yml/badge.svg)](https://github.com/RainulHakim/alternate-app/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/live-alternate--app--pi.vercel.app-2d6a4f)](https://alternate-app-pi.vercel.app)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Serverless-000?logo=vercel)

[**Try it live**](https://alternate-app-pi.vercel.app)

<img src="docs/screenshot.jpg" alt="AlternAte home page" width="820">

**Used by 100+ Davidson College students.**

</div>

## Features

| Feature            | What it does                                                                                                                           |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Meal analysis**  | Calories, protein, carbs, fat, fiber, sugar and sodium, plus health flags (high sodium, low fiber, …) and **3 goal-based swaps**         |
| **Photo analysis** | Snap or upload a food photo and get the same breakdown using Gemini vision                                                             |
| **Compare meals**  | Two meals side by side: which fits your goal better, the tradeoffs, and how to improve either                                         |
| **Diet check**     | Paste a whole day of eating to get a 0–100 score, what's working, what's off, and a realistic improved version of the day               |
| **Weekly score**   | Saved meals roll up into a weekly health score (sodium, sugar, fiber, protein, calories, variety) with a tier rating and pattern insights |
| **Leaderboard**    | Points for saving meals, finishing diet checks and logging consistently, with a weekly leaderboard against friends                    |

Goals supported: weight loss, muscle gain, heart health and balanced eating, with dietary restrictions applied to every suggestion.

## How it works

```mermaid
flowchart LR
  UI[React SPA] -->|meal text / photo + goal| FN[/api/gemini<br/>Vercel serverless function/]
  FN -->|API key stays server-side| G1[Gemini 2.5 Flash<br/>analysis · compare · vision]
  FN --> G2[Gemini 2.5 Flash-Lite<br/>fast breakdowns]
  G1 & G2 -->|strict JSON| FN --> UI
  UI --> LS[(localStorage<br/>meal log · points)]
```

- **The API key never reaches the browser.** All model calls go through one serverless function. Locally, a small Express proxy does the same job.
- **Two models, matched to the task.** Full analysis, comparisons and vision use Gemini 2.5 Flash. Quick breakdowns use Flash-Lite for speed and cost.
- **Structured output.** Responses are requested as strict JSON, and malformed responses are repaired before parsing, so the UI always gets structured data.
- **Client-side persistence.** The meal log, points and completed tips live in `localStorage` for this prototype.

## Tech stack

**Frontend:** React 19, Vite 7, Tailwind CSS, Framer Motion, shadcn-style UI primitives, Lucide<br/>
**Backend:** Vercel serverless function (production), Express proxy (local development)<br/>
**AI:** Google Gemini 2.5 Flash and Flash-Lite (text and vision)<br/>
**Tooling:** ESLint, Vitest, GitHub Actions

## Getting started

The app lives in [`my-app/`](my-app).

```bash
cd my-app
npm install
echo "GEMINI_API_KEY=your_key_here" > .env.local   # from Google AI Studio
npm run dev
```

`npm run dev` starts the Gemini proxy (port 5174) and the Vite dev server together.

| Command               | Purpose                                     |
| --------------------- | ------------------------------------------- |
| `npm run dev`         | Proxy + Vite dev server                     |
| `npm run dev:vite`    | Vite only                                   |
| `npm run start:proxy` | Local Gemini proxy only                     |
| `npm run build`       | Production build                            |
| `npm run lint`        | ESLint                                      |
| `npm test`            | Unit tests (Vitest)                         |
| `npm run test:gemini` | Check the Gemini key and connection         |

**Deploying:** import the repo into Vercel with **Root Directory `my-app`** and set `GEMINI_API_KEY` as an environment variable.

## Project structure

```
my-app/
  api/gemini.js              Vercel serverless function (production AI endpoint)
  server/gemini-proxy.cjs    local Express proxy that mirrors the function
  scripts/                   env check and Gemini connection test
  src/
    App.jsx                  app shell: state, routing between pages, persistence
    api/
      client.js              typed wrappers around /api/gemini (analyze, compare, diet, insights)
      prompts.js             system prompts, one per feature
    pages/                   Home, Analyze, Meal Log, Insights, Leaderboard, Settings, Auth
    components/
      ui.jsx                 primitives: Btn, Card, Pill, Spinner, Toast, ...
      layout/                Nav, Logo, hero background
      meal/                  meal input, results, alternatives, compare, diet check
      nutrition/             nutrient ribbon, impact meter, flags
    hooks/                   scroll-reveal and count-up animations
    lib/
      scoring.js             weekly health score, alerts, diet tiers (unit tested)
      storage.js             localStorage persistence
      constants.js           goals, restrictions, examples
    styles/GlobalStyles.jsx  design tokens and global CSS
  vercel.json                build + function settings
docs/                        screenshots
```

## Team

Built at Davidson College by Rainul Hakim and [Jogarenas](https://github.com/Jogarenas).
