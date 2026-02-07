import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { DurationPipe } from '../../shared/pipes/duration.pipe';
import { AppButtonComponent } from '../../shared/components/button/app-button.component';

@Component({
  selector: 'app-recipe-details-page',
  standalone: true,
  imports: [RouterLink, DurationPipe, AppButtonComponent],
  templateUrl: './recipe-details.page.html',
  styleUrl: './recipe-details.page.css'
})
export class RecipeDetailsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly recipesService = inject(RecipesService);

  readonly id = Number(this.route.snapshot.paramMap.get('id'));
  readonly recipe = this.recipesService.getById(this.id);

  toggleFavorite(): void {
    if (!Number.isFinite(this.id)) return;
    this.recipesService.toggleFavorite(this.id);
  }
}
