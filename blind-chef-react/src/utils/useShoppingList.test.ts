import { renderHook, act } from '@testing-library/react';
import { useShoppingList } from './useShoppingList';

beforeEach(() => {
  localStorage.clear();
});

describe('useShoppingList', () => {
  test('starts empty when localStorage is empty', () => {
    const { result } = renderHook(() => useShoppingList());
    expect(result.current.items).toHaveLength(0);
  });

  test('addIngredients adds items with correct shape', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Classic Pancakes', ['1 cup flour', '2 eggs']);
    });
    expect(result.current.items).toHaveLength(2);
    expect(result.current.items[0]).toMatchObject({
      recipeId: 'pancakes',
      recipeTitle: 'Classic Pancakes',
      ingredient: '1 cup flour',
    });
  });

  test('re-adding the same recipe replaces its items without duplicating', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Classic Pancakes', ['1 cup flour', '2 eggs']);
    });
    act(() => {
      result.current.addIngredients('pancakes', 'Classic Pancakes', ['2 cups flour', '4 eggs']);
    });
    expect(result.current.items).toHaveLength(2);
    expect(result.current.items[0].ingredient).toBe('2 cups flour');
  });

  test('addIngredients from multiple recipes accumulates all items', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Pancakes', ['flour']);
      result.current.addIngredients('guacamole', 'Guacamole', ['avocado', 'lime']);
    });
    expect(result.current.items).toHaveLength(3);
  });

  test('removeRecipe removes only that recipe\'s items', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Pancakes', ['flour']);
      result.current.addIngredients('guacamole', 'Guacamole', ['avocado', 'lime']);
    });
    act(() => {
      result.current.removeRecipe('pancakes');
    });
    expect(result.current.items).toHaveLength(2);
    expect(result.current.items.every((i) => i.recipeId === 'guacamole')).toBe(true);
  });

  test('clearAll empties the list', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Pancakes', ['flour', 'eggs', 'milk']);
    });
    act(() => {
      result.current.clearAll();
    });
    expect(result.current.items).toHaveLength(0);
  });

  test('persists items to localStorage', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Pancakes', ['flour']);
    });
    const stored = JSON.parse(localStorage.getItem('shoppingList') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].ingredient).toBe('flour');
  });

  test('clearAll removes the localStorage entry', () => {
    const { result } = renderHook(() => useShoppingList());
    act(() => {
      result.current.addIngredients('pancakes', 'Pancakes', ['flour']);
    });
    act(() => {
      result.current.clearAll();
    });
    expect(localStorage.getItem('shoppingList')).toBeNull();
  });

  test('loads persisted items from localStorage on mount', () => {
    localStorage.setItem(
      'shoppingList',
      JSON.stringify([{ recipeId: 'hummus', recipeTitle: 'Hummus', ingredient: 'chickpeas' }])
    );
    const { result } = renderHook(() => useShoppingList());
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].ingredient).toBe('chickpeas');
  });
});
