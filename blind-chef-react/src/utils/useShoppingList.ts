import { useState } from 'react';

export interface ShoppingItem {
  recipeId: string;
  recipeTitle: string;
  ingredient: string;
}

const KEY = 'shoppingList';

function load(): ShoppingItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(items: ShoppingItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(load);

  const addIngredients = (recipeId: string, recipeTitle: string, ingredients: string[]) => {
    setItems((prev) => {
      // Replace any existing items from this recipe so re-adding doesn't duplicate
      const without = prev.filter((i) => i.recipeId !== recipeId);
      const next = [
        ...without,
        ...ingredients.map((ingredient) => ({ recipeId, recipeTitle, ingredient })),
      ];
      save(next);
      return next;
    });
  };

  const removeRecipe = (recipeId: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.recipeId !== recipeId);
      save(next);
      return next;
    });
  };

  const clearAll = () => {
    setItems([]);
    localStorage.removeItem(KEY);
  };

  return { items, addIngredients, removeRecipe, clearAll };
}
