export type RecipeTag = 'Vegan' | 'Vegetarian' | 'Gluten-Free' | 'Dairy-Free' | 'Quick';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Snack';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: string;
  cookTime: string;
  servings: number;
  ingredients: string[];
  steps: string[];
  tags: RecipeTag[];
}

// Each link must have a 'label' for the screen reader and a 'path' to go to.
export interface NavItem {
  label: string;
  path: string;
}
