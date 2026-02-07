import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage)
  },
  {
    path: 'recipes',
    loadComponent: () => import('./pages/recipes/recipes.page').then((m) => m.RecipesPage)
  },
  {
    path: 'recipes/new',
    loadComponent: () => import('./pages/recipe-form/recipe-form.page').then((m) => m.RecipeFormPage)
  },
  {
    path: 'recipes/:id',
    loadComponent: () =>
      import('./pages/recipe-details/recipe-details.page').then((m) => m.RecipeDetailsPage)
  },
  {
    path: 'recipes/:id/edit',
    loadComponent: () => import('./pages/recipe-form/recipe-form.page').then((m) => m.RecipeFormPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.page').then((m) => m.NotFoundPage)
  }
];
