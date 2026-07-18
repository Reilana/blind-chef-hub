import { scaleText } from './scaleText';

describe('scaleText', () => {
  describe('ratio === 1', () => {
    test('returns text unchanged for whole numbers', () => {
      expect(scaleText('2 eggs', 1)).toBe('2 eggs');
    });
    test('returns text unchanged for fractions', () => {
      expect(scaleText('1/2 cup sugar', 1)).toBe('1/2 cup sugar');
    });
    test('returns text unchanged for mixed numbers', () => {
      expect(scaleText('1 1/2 cups milk', 1)).toBe('1 1/2 cups milk');
    });
    test('returns text unchanged when no leading quantity', () => {
      expect(scaleText('Salt and pepper to taste', 1)).toBe('Salt and pepper to taste');
    });
  });

  describe('whole number scaling', () => {
    test('doubles whole numbers', () => {
      expect(scaleText('2 eggs', 2)).toBe('4 eggs');
    });
    test('halves whole numbers', () => {
      expect(scaleText('4 garlic cloves, minced', 0.5)).toBe('2 garlic cloves, minced');
    });
    test('produces a fraction when result is non-whole', () => {
      expect(scaleText('3 garlic cloves, minced', 0.5)).toBe('1 1/2 garlic cloves, minced');
    });
    test('triples whole numbers', () => {
      expect(scaleText('1 cup flour', 3)).toBe('3 cup flour');
    });
  });

  describe('fraction scaling', () => {
    test('doubles a half to a whole', () => {
      expect(scaleText('1/2 cup sugar', 2)).toBe('1 cup sugar');
    });
    test('scales quarter to whole', () => {
      expect(scaleText('1/4 teaspoon salt', 4)).toBe('1 teaspoon salt');
    });
    test('doubles three-quarters to one-and-a-half', () => {
      expect(scaleText('3/4 cup milk', 2)).toBe('1 1/2 cup milk');
    });
    test('halves a half to a quarter', () => {
      expect(scaleText('1/2 teaspoon cumin', 0.5)).toBe('1/4 teaspoon cumin');
    });
  });

  describe('mixed number scaling', () => {
    test('doubles mixed number to whole', () => {
      expect(scaleText('1 1/2 cups milk', 2)).toBe('3 cups milk');
    });
    test('doubles mixed number producing new mixed number', () => {
      expect(scaleText('2 1/4 cups flour', 2)).toBe('4 1/2 cups flour');
    });
    test('halves mixed number', () => {
      expect(scaleText('1 1/2 cups milk', 0.5)).toBe('3/4 cups milk');
    });
  });

  describe('range quantities', () => {
    test('scales both ends of a range', () => {
      expect(scaleText('6 to 8 apples, peeled', 0.5)).toBe('3 to 4 apples, peeled');
    });
    test('doubles a range', () => {
      expect(scaleText('1 to 2 tablespoons oil', 2)).toBe('2 to 4 tablespoons oil');
    });
  });

  describe('no-quantity text', () => {
    test('returns text unchanged when no leading quantity', () => {
      expect(scaleText('Salt and pepper to taste', 2)).toBe('Salt and pepper to taste');
    });
    test('returns text unchanged for descriptive ingredients', () => {
      expect(scaleText('Fresh parsley to serve', 3)).toBe('Fresh parsley to serve');
    });
    test('returns text unchanged for text starting with a word', () => {
      expect(scaleText('Juice of 1 lime', 2)).toBe('Juice of 1 lime');
    });
  });
});
