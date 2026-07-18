import { useState } from 'react';

function loadSet(key: string): Set<number> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set<number>(JSON.parse(raw)) : new Set<number>();
  } catch {
    return new Set<number>();
  }
}

function saveSet(key: string, set: Set<number>) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

export function useRecipeProgress(id: string) {
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(() =>
    loadSet(`progress-${id}-ingredients`)
  );
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(() =>
    loadSet(`progress-${id}-steps`)
  );

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      saveSet(`progress-${id}-ingredients`, next);
      return next;
    });
  };

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      saveSet(`progress-${id}-steps`, next);
      return next;
    });
  };

  const clearProgress = () => {
    setCheckedIngredients(new Set());
    setCheckedSteps(new Set());
    localStorage.removeItem(`progress-${id}-ingredients`);
    localStorage.removeItem(`progress-${id}-steps`);
  };

  return { checkedIngredients, checkedSteps, toggleIngredient, toggleStep, clearProgress };
}
