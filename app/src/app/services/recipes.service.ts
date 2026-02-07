import { Injectable, signal } from '@angular/core';
import { seedRecipes } from '../data/seed-recipes';
import { Recipe, RecipeUpsert } from '../models/recipe.model';
import { safeJsonParse } from '../utils/json';

const STORAGE_KEY = 'recipe-book.recipes.v1';

@Injectable({ providedIn: 'root' })
export class RecipesService {
  private readonly recipesSignal = signal<Recipe[]>(seedRecipes);
  readonly recipes = this.recipesSignal.asReadonly();

  constructor() {
    const stored = safeJsonParse<Recipe[]>(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored) && stored.length > 0) {
      this.recipesSignal.set(stored);
    } else {
      this.persist();
    }
  }

  getById(id: number): Recipe | undefined {
    return this.recipesSignal().find((recipe) => recipe.id === id);
  }

  add(recipe: RecipeUpsert): Recipe {
    const newRecipe: Recipe = { ...recipe, id: this.nextId() };
    this.recipesSignal.update((recipes) => [newRecipe, ...recipes]);
    this.persist();
    return newRecipe;
  }

  update(id: number, recipe: RecipeUpsert): boolean {
    const current = this.recipesSignal();
    const index = current.findIndex((r) => r.id === id);
    if (index === -1) return false;

    const updated: Recipe = { ...recipe, id };
    this.recipesSignal.set([...current.slice(0, index), updated, ...current.slice(index + 1)]);
    this.persist();
    return true;
  }

  remove(id: number): boolean {
    const current = this.recipesSignal();
    const next = current.filter((recipe) => recipe.id !== id);
    if (next.length === current.length) return false;

    this.recipesSignal.set(next);
    this.persist();
    return true;
  }

  toggleFavorite(id: number): void {
    this.recipesSignal.update((recipes) =>
      recipes.map((recipe) =>
        recipe.id === id ? { ...recipe, isFavorite: !recipe.isFavorite } : recipe
      )
    );
    this.persist();
  }

  private nextId(): number {
    const ids = this.recipesSignal().map((recipe) => recipe.id);
    return (ids.length ? Math.max(...ids) : 0) + 1;
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.recipesSignal()));
  }
}
