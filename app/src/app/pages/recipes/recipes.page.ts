import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipesService } from '../../services/recipes.service';
import { Recipe, RecipeType } from '../../models/recipe.model';
import { RecipeCardComponent } from '../../shared/components/recipe-card/recipe-card.component';

type TypeFilter = RecipeType | 'all';

@Component({
  selector: 'app-recipes-page',
  standalone: true,
  imports: [FormsModule, RecipeCardComponent],
  templateUrl: './recipes.page.html',
  styleUrl: './recipes.page.css'
})
export class RecipesPage {
  private readonly recipesService = inject(RecipesService);
  readonly recipes = this.recipesService.recipes;

  nameQuery = '';
  typeFilter: TypeFilter = 'all';
  maxTimeMinutes: number | null = null;
  onlyFavorites = false;

  readonly typeOptions: ReadonlyArray<{ value: TypeFilter; label: string }> = [
    { value: 'all', label: 'Все' },
    { value: 'breakfast', label: 'Завтрак' },
    { value: 'lunch', label: 'Обед' },
    { value: 'dinner', label: 'Ужин' },
    { value: 'snack', label: 'Перекус' },
    { value: 'dessert', label: 'Десерт' },
    { value: 'drink', label: 'Напиток' }
  ];

  filteredRecipes(): Recipe[] {
    const query = this.nameQuery.trim().toLowerCase();
    const maxTime = this.maxTimeMinutes ?? null;

    return this.recipes()
      .filter((recipe) => (query ? recipe.name.toLowerCase().includes(query) : true))
      .filter((recipe) => (this.typeFilter === 'all' ? true : recipe.type === this.typeFilter))
      .filter((recipe) => (maxTime === null ? true : recipe.cookTimeMinutes <= maxTime))
      .filter((recipe) => (this.onlyFavorites ? recipe.isFavorite : true));
  }

  resetFilters(): void {
    this.nameQuery = '';
    this.typeFilter = 'all';
    this.maxTimeMinutes = null;
    this.onlyFavorites = false;
  }

  onFavoriteToggled(id: number): void {
    this.recipesService.toggleFavorite(id);
  }
}
