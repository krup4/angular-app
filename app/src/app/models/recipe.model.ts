export type RecipeType = 'breakfast' | 'lunch' | 'dinner' | 'dessert' | 'drink' | 'snack';

export interface Recipe {
  id: number;
  name: string;
  image: string;
  description: string;
  type: RecipeType;
  cookTimeMinutes: number;
  ingredients: string[];
  steps: string[];
  isFavorite: boolean;
}

export type RecipeUpsert = Omit<Recipe, 'id'>;
