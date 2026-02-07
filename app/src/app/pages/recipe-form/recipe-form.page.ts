import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { RecipeType, RecipeUpsert } from '../../models/recipe.model';
import { AppButtonComponent } from '../../shared/components/button/app-button.component';

type FormModel = RecipeUpsert;

@Component({
  selector: 'app-recipe-form-page',
  standalone: true,
  imports: [FormsModule, RouterLink, AppButtonComponent],
  templateUrl: './recipe-form.page.html',
  styleUrl: './recipe-form.page.css'
})
export class RecipeFormPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly recipesService = inject(RecipesService);

  readonly id = this.route.snapshot.paramMap.get('id');
  readonly isEdit = this.id !== null;

  model: FormModel = this.createEmptyModel();
  stepsText = '';
  ingredientsText = '';

  readonly typeOptions: ReadonlyArray<{ value: RecipeType; label: string }> = [
    { value: 'breakfast', label: 'Завтрак' },
    { value: 'lunch', label: 'Обед' },
    { value: 'dinner', label: 'Ужин' },
    { value: 'snack', label: 'Перекус' },
    { value: 'dessert', label: 'Десерт' },
    { value: 'drink', label: 'Напиток' }
  ];

  constructor() {
    if (this.isEdit) {
      const idNumber = Number(this.id);
      const recipe = this.recipesService.getById(idNumber);
      if (recipe) {
        this.model = {
          name: recipe.name,
          image: recipe.image,
          description: recipe.description,
          type: recipe.type,
          cookTimeMinutes: recipe.cookTimeMinutes,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          isFavorite: recipe.isFavorite
        };
        this.ingredientsText = recipe.ingredients.join('\n');
        this.stepsText = recipe.steps.join('\n');
      }
    }
  }

  submit(form: NgForm): void {
    if (!form.valid) return;

    const dto: RecipeUpsert = {
      ...this.model,
      ingredients: this.lines(this.ingredientsText),
      steps: this.lines(this.stepsText),
      cookTimeMinutes: Number(this.model.cookTimeMinutes),
      isFavorite: Boolean(this.model.isFavorite)
    };

    if (this.isEdit) {
      const idNumber = Number(this.id);
      const ok = this.recipesService.update(idNumber, dto);
      if (ok) void this.router.navigate(['/recipes', idNumber]);
      return;
    }

    const created = this.recipesService.add(dto);
    void this.router.navigate(['/recipes', created.id]);
  }

  remove(): void {
    if (!this.isEdit) return;
    const idNumber = Number(this.id);
    const ok = this.recipesService.remove(idNumber);
    if (ok) void this.router.navigate(['/recipes']);
  }

  private createEmptyModel(): FormModel {
    return {
      name: '',
      image: '',
      description: '',
      type: 'dinner',
      cookTimeMinutes: 20,
      ingredients: [],
      steps: [],
      isFavorite: false
    };
  }

  private lines(text: string): string[] {
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  }
}
