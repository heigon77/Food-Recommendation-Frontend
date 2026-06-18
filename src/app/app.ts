import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { API_BASE, FoodService, Suggestion } from './food.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private api = inject(FoodService);

  readonly apiDocs = `${API_BASE}/docs`;
  readonly allFoods = signal<string[]>([]);
  readonly query = signal('');
  readonly selected = signal<string[]>([]);
  readonly suggestions = signal<Suggestion[]>([]);
  readonly loading = signal(false);
  readonly loadingFoods = signal(true);
  readonly error = signal<string | null>(null);
  readonly hasSearched = signal(false);

  /** Autocomplete matches for the current query (max 8, excluding picks). */
  readonly matches = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return [];
    const picked = new Set(this.selected());
    return this.allFoods()
      .filter((f) => f.includes(q) && !picked.has(f))
      .slice(0, 8);
  });

  private readonly maxScore = computed(() =>
    Math.max(0.0001, ...this.suggestions().map((s) => s.score)),
  );

  async ngOnInit(): Promise<void> {
    try {
      const foods = await this.api.getFoods();
      this.allFoods.set(foods);
    } catch {
      this.error.set(
        'Could not load the food list. The API may be waking up — reload in a few seconds.',
      );
    } finally {
      this.loadingFoods.set(false);
    }
  }

  onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  add(food: string): void {
    if (!this.selected().includes(food)) {
      this.selected.update((s) => [...s, food]);
    }
    this.query.set('');
  }

  remove(food: string): void {
    this.selected.update((s) => s.filter((f) => f !== food));
  }

  clearAll(): void {
    this.selected.set([]);
    this.suggestions.set([]);
    this.hasSearched.set(false);
    this.error.set(null);
  }

  async getSuggestions(): Promise<void> {
    if (this.selected().length === 0) return;
    this.loading.set(true);
    this.error.set(null);
    this.hasSearched.set(true);
    try {
      const res = await this.api.recommend(this.selected(), 8);
      this.suggestions.set(res.suggestions);
    } catch {
      this.error.set(
        'Request failed. The free Space may be cold-starting — wait a few seconds and try again.',
      );
      this.suggestions.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  scorePct(s: Suggestion): number {
    return Math.round((s.score / this.maxScore()) * 100);
  }
}
