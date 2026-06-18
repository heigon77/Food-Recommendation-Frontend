# 🍽️ Food Recommendation — Frontend

Angular UI for the **Food Recommendation System**: pick a few foods and get
combinations that go well together. It talks to the FastAPI backend (a **LightGCN**
graph-neural-net recommender trained on RecipeNLG) running on a Hugging Face Space.

🔗 **Live demo:** <https://food-recommendation.heigonsoldera77.workers.dev/>

Part of a multi-repo project:

| Repo | Role |
|------|------|
| [Food-Recommendation-Training](https://github.com/heigon77/Food-Recommendation-Training) | Train the LightGCN recommender, export the model |
| [Food-Recommendation-Backend](https://huggingface.co/spaces/heigon77/Food-Recommendation-Backend) | FastAPI API on a Hugging Face Space |
| **Food-Recommendation-Frontend** (this) | Angular UI: food picker + suggestions |

## Features
- Autocomplete food picker (fed by the backend `/foods` endpoint), selections as chips.
- Calls `POST /recommend` and shows suggested foods with a relative-score bar.
- Cold-start aware: tells the user the free Space may take a moment to wake up.

## Configure the backend URL
The API base URL lives in [`src/app/food.service.ts`](src/app/food.service.ts):

```ts
export const API_BASE = 'https://heigon77-food-recommendation-backend.hf.space';
```

## Run locally
```bash
npm install
npm start        # http://localhost:4200
```

## Build
```bash
npm run build    # outputs to dist/Food-Recommendation-Frontend/browser
```

## Deploy (free) — Cloudflare Pages
Push to GitHub, then on **Cloudflare → Workers & Pages → Create → Pages → Connect to Git**:

- **Framework preset:** `Angular`
- **Build command:** `npm run build`
- **Build output directory:** `dist/Food-Recommendation-Frontend/browser`

Each `git push` redeploys automatically. (Vercel/Netlify work the same way with those
three fields.)
