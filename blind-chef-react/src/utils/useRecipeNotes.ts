import { useState, useEffect } from 'react';

export function useRecipeNotes(id: string) {
  const [notes, setNotes] = useState(() => {
    try { return localStorage.getItem(`recipe-notes-${id}`) ?? ''; } catch { return ''; }
  });

  useEffect(() => {
    try {
      if (notes) {
        localStorage.setItem(`recipe-notes-${id}`, notes);
      } else {
        localStorage.removeItem(`recipe-notes-${id}`);
      }
    } catch {}
  }, [id, notes]);

  return { notes, setNotes };
}
