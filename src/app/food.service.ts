import { Injectable } from '@angular/core';

// Backend (FastAPI item2vec) deployed on a Hugging Face Space.
// Change this if you redeploy the API elsewhere.
export const API_BASE = 'https://heigon77-food-recommendation-backend.hf.space';

export interface Suggestion {
  food: string;
  score: number;
}

export interface RecommendResponse {
  input: string[];
  unknown: string[];
  suggestions: Suggestion[];
}

@Injectable({ providedIn: 'root' })
export class FoodService {
  /** Full vocabulary for the autocomplete picker. */
  async getFoods(): Promise<string[]> {
    const res = await fetch(`${API_BASE}/foods`);
    if (!res.ok) throw new Error(`/foods responded ${res.status}`);
    const data = await res.json();
    return data.foods as string[];
  }

  /** Ask the model for foods that combine well with the selected ones. */
  async recommend(foods: string[], topN = 8): Promise<RecommendResponse> {
    const res = await fetch(`${API_BASE}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ foods, top_n: topN }),
    });
    if (!res.ok) throw new Error(`/recommend responded ${res.status}`);
    return res.json();
  }
}
