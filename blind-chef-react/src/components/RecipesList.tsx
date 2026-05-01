import React from 'react';
import { Recipe } from '../types';

interface Props {
  recipes: Recipe[];
}

const RecipeList: React.FC<Props> = ({ recipes }) => {
  return (
    // 'grid-cols-1' for mobile, 'md:grid-cols-3' for larger screens.
    // 'gap-6' creates clear space between items for low-vision clarity.
    <section aria-label="Available Recipes" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          // 'shadow-md' adds depth, 'rounded-lg' rounds corners.
          // 'border-l-4' with a color provides a high-contrast visual cue for category.
          className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{recipe.title}</h2>
            <p className="text-slate-600 mb-4">{recipe.description}</p>
          </div>

          <div className="flex justify-between items-center mt-4">
            {/* Using a high-contrast 'badge' style */}
            <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-semibold">
              {recipe.difficulty}
            </span>

            <a
              href={`/recipe/${recipe.id}`}
              className="text-orange-600 font-bold hover:text-orange-800 focus:ring-4 focus:ring-orange-300 outline-none"
              aria-label={`View full recipe for ${recipe.title}`}
            >
              View Recipe &rarr;
            </a>
          </div>
        </div>
      ))}
    </section>
  );
};

export default RecipeList;
