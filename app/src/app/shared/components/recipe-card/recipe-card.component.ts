import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DurationPipe } from '../../pipes/duration.pipe';
import { HoverHighlightDirective } from '../../directives/hover-highlight.directive';
import { Recipe } from '../../../models/recipe.model';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [RouterLink, DurationPipe, HoverHighlightDirective],
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.css'
})
export class RecipeCardComponent {
  readonly recipe = input.required<Recipe>();
  readonly favoriteToggled = output<number>();
}
