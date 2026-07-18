import React from 'react';
import { Recipe, RecipeTag } from '../types';

const ALL_TAGS: RecipeTag[] = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Quick'];

interface RecipeSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Recipe['category'] | '';
  onCategoryChange: (category: Recipe['category'] | '') => void;
  selectedDifficulty: Recipe['difficulty'] | '';
  onDifficultyChange: (difficulty: Recipe['difficulty'] | '') => void;
  selectedTags: RecipeTag[];
  onTagsChange: (tags: RecipeTag[]) => void;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  favoritesCount: number;
}

const categories: Array<Recipe['category'] | ''> = [
  '', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack',
];

const difficulties: Array<Recipe['difficulty'] | ''> = [
  '', 'Easy', 'Medium', 'Hard',
];

const selectClass =
  'bg-chef-surface dark:bg-[#231d18] border border-chef-border dark:border-chef-dark-border rounded-lg px-4 py-2 text-chef-strong dark:text-chef-dark-strong text-base focus:outline-none focus:ring-4 focus:ring-[#9f2f14] dark:focus:ring-[#ffa270] focus:border-chef-strong dark:focus:border-chef-dark-strong';

const RecipeSearch: React.FC<RecipeSearchProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedTags,
  onTagsChange,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  favoritesCount,
}) => {
  const toggleTag = (tag: RecipeTag) => {
    onTagsChange(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag]
    );
  };

  return (
    <div
      role="search"
      aria-label="Filter recipes"
      className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-xl shadow-md px-6 py-5 mb-6"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-chef-muted dark:text-chef-dark-muted mb-3">
        Find a recipe
      </p>

      {/* Search + dropdowns */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <label htmlFor="recipe-search" className="sr-only">
          Search recipes by name
        </label>
        <input
          id="recipe-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name..."
          className="flex-1 bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border rounded-lg px-4 py-2 text-chef-strong dark:text-chef-dark-strong text-base placeholder-chef-border dark:placeholder-chef-dark-border focus:outline-none focus:ring-4 focus:ring-[#9f2f14] dark:focus:ring-[#ffa270] focus:border-chef-strong dark:focus:border-chef-dark-strong"
        />

        <label htmlFor="category-filter" className="sr-only">
          Filter by category
        </label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as Recipe['category'] | '')}
          className={selectClass}
          aria-label="Filter by category"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === '' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        <label htmlFor="difficulty-filter" className="sr-only">
          Filter by difficulty
        </label>
        <select
          id="difficulty-filter"
          value={selectedDifficulty}
          onChange={(e) => onDifficultyChange(e.target.value as Recipe['difficulty'] | '')}
          className={selectClass}
          aria-label="Filter by difficulty"
        >
          {difficulties.map((d) => (
            <option key={d} value={d}>
              {d === '' ? 'All Difficulties' : d}
            </option>
          ))}
        </select>
      </div>

      {/* Tag pills + favorites toggle */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs font-bold uppercase tracking-widest text-chef-muted dark:text-chef-dark-muted mr-1">
          Dietary:
        </span>
        {ALL_TAGS.map((tag) => {
          const active = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              aria-pressed={active}
              className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ${
                active
                  ? 'bg-chef-strong dark:bg-chef-dark-strong text-white border-chef-strong dark:border-chef-dark-strong'
                  : 'bg-white dark:bg-[#1b1714] text-chef-muted dark:text-chef-dark-muted border-chef-border dark:border-chef-dark-border hover:border-chef-strong dark:hover:border-chef-dark-strong'
              }`}
            >
              {tag}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onToggleFavoritesOnly}
          aria-pressed={showFavoritesOnly}
          className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ml-auto ${
            showFavoritesOnly
              ? 'bg-chef-strong dark:bg-chef-dark-strong text-white border-chef-strong dark:border-chef-dark-strong'
              : 'bg-white dark:bg-[#1b1714] text-chef-muted dark:text-chef-dark-muted border-chef-border dark:border-chef-dark-border hover:border-chef-strong dark:hover:border-chef-dark-strong'
          }`}
        >
          {showFavoritesOnly ? '♥' : '♡'} Saved
          {favoritesCount > 0 && ` (${favoritesCount})`}
        </button>
      </div>
    </div>
  );
};

export default RecipeSearch;
