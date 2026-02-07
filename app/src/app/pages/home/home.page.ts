import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { RecipeCardComponent } from '../../shared/components/recipe-card/recipe-card.component';
import { AppButtonComponent } from '../../shared/components/button/app-button.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, RecipeCardComponent, AppButtonComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css'
})
export class HomePage {
  private readonly recipesService = inject(RecipesService);

  readonly allRecipes = this.recipesService.recipes;
  readonly topRecipes = computed(() => this.allRecipes().slice(0, 3));
  readonly favoritesCount = computed(() => this.allRecipes().filter((r) => r.isFavorite).length);

  onFavoriteToggled(id: number): void {
    this.recipesService.toggleFavorite(id);
  }
}
