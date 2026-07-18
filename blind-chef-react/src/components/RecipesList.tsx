import React from 'react';
import { Link } from 'react-router-dom';
import { Recipe } from '../types';

interface Props {
  recipes: Recipe[];
  favorites?: Set<string>;
  onToggleFavorite?: (id: string) => void;
}

function totalMins(prep: string, cook: string): number {
  return (parseInt(prep, 10) || 0) + (parseInt(cook, 10) || 0);
}

const RecipeList: React.FC<Props> = ({ recipes, favorites, onToggleFavorite }) => {
  return (
    <section
      aria-label="Available Recipes"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4"
    >
      {recipes.map((recipe) => {
        const isFav = favorites?.has(recipe.id) ?? false;
        const mins  = totalMins(recipe.prepTime, recipe.cookTime);

        return (
          <article
            key={recipe.id}
            className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-xl shadow-md border-l-4 border-l-chef-accent dark:border-l-chef-dark-accent flex flex-col justify-between p-6 group"
          >
            <div>
              {/* Title — the primary link for the card */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <h2 className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong leading-tight">
                  <Link
                    to={`/recipe/${recipe.id}`}
                    className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
                  >
                    {recipe.title}
                  </Link>
                </h2>

                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(recipe.id)}
                    aria-label={isFav ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
                    aria-pressed={isFav}
                    className="flex-shrink-0 text-xl leading-none text-chef-accent dark:text-chef-dark-accent hover:scale-110 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                )}
              </div>

              <p className="text-chef-muted dark:text-chef-dark-muted mb-3 text-sm leading-relaxed">
                {recipe.description}
              </p>

              {recipe.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#edf7ed] dark:bg-[#1a2e1a] border border-[#a3c9a3] dark:border-[#3a5a3a] text-[#2d5a2d] dark:text-[#7ec87e] px-2 py-0.5 rounded-full text-xs font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-between items-center gap-2 mt-4">
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#fff4d7] dark:bg-[#312821] border border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  {recipe.category}
                </span>
                <span className="bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  {recipe.difficulty}
                </span>
                {mins > 0 && (
                  <span className="bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted px-3 py-1 rounded-full text-xs font-bold">
                    {mins} min
                  </span>
                )}
              </div>

              <Link
                to={`/recipe/${recipe.id}`}
                tabIndex={-1}
                aria-hidden="true"
                className="font-bold text-chef-strong dark:text-chef-dark-strong group-hover:underline text-sm"
              >
                View Recipe &rarr;
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default RecipeList;
