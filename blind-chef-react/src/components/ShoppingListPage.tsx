import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShoppingList } from '../utils/useShoppingList';
import { usePageMeta } from '../utils/usePageMeta';

const ShoppingListPage: React.FC = () => {
  usePageMeta({
    title: 'Shopping List — The Blind Chef',
    description: 'Your saved ingredients from The Blind Chef recipes, ready to take to the store.',
  });
  const { items, removeRecipe, clearAll } = useShoppingList();
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [copied, setCopied]   = useState(false);

  // Group items by recipe
  const byRecipe = items.reduce<Record<string, typeof items>>((acc, item) => {
    if (!acc[item.recipeId]) acc[item.recipeId] = [];
    acc[item.recipeId].push(item);
    return acc;
  }, {});

  const recipeIds = Object.keys(byRecipe);

  const toggleCheck = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCopy = async () => {
    const text = recipeIds
      .map((id) => {
        const group = byRecipe[id];
        return `${group[0].recipeTitle}:\n${group.map((i) => `  - ${i.ingredient}`).join('\n')}`;
      })
      .join('\n\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8">
      <Link
        to="/recipes"
        className="inline-block mb-6 font-bold font-body text-chef-strong dark:text-chef-dark-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
      >
        &larr; Back to all recipes
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="font-heading font-bold text-4xl text-chef-strong dark:text-chef-dark-strong">
          Shopping List
        </h1>

        {items.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong text-chef-strong dark:text-chef-dark-strong hover:bg-chef-strong dark:hover:bg-chef-dark-strong hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              {copied ? '✓ Copied!' : '⎘ Copy to clipboard'}
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg border-2 border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {recipeIds.length === 0 ? (
        <div className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-2xl p-10 text-center">
          <p className="text-chef-muted dark:text-chef-dark-muted text-lg mb-4">
            Your shopping list is empty.
          </p>
          <p className="text-chef-muted dark:text-chef-dark-muted text-sm mb-6">
            Open any recipe and tap "Add to shopping list" to collect ingredients here.
          </p>
          <Link
            to="/recipes"
            className="inline-flex items-center min-h-[44px] px-6 py-2 font-bold rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong text-chef-strong dark:text-chef-dark-strong hover:bg-chef-strong dark:hover:bg-chef-dark-strong hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
          >
            Browse recipes
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {recipeIds.map((recipeId) => {
            const group = byRecipe[recipeId];
            const title = group[0].recipeTitle;
            return (
              <section
                key={recipeId}
                aria-labelledby={`recipe-${recipeId}`}
                className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-xl p-6"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2
                    id={`recipe-${recipeId}`}
                    className="font-heading text-xl text-chef-strong dark:text-chef-dark-strong"
                  >
                    <Link
                      to={`/recipe/${recipeId}`}
                      className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
                    >
                      {title}
                    </Link>
                  </h2>
                  <button
                    type="button"
                    onClick={() => removeRecipe(recipeId)}
                    aria-label={`Remove ${title} from shopping list`}
                    className="text-xs font-bold text-chef-muted dark:text-chef-dark-muted underline hover:text-red-600 dark:hover:text-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded whitespace-nowrap"
                  >
                    Remove
                  </button>
                </div>

                <ul className="space-y-2">
                  {group.map((item, idx) => {
                    const key = `${recipeId}-${idx}`;
                    const isChecked = checked[key] ?? false;
                    return (
                      <li key={key}>
                        <label
                          className={`flex items-center gap-3 cursor-pointer transition-colors ${
                            isChecked
                              ? 'line-through text-chef-border dark:text-chef-dark-border'
                              : 'text-chef-muted dark:text-chef-dark-muted'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleCheck(key)}
                            className="w-5 h-5 accent-[#9f2f14] dark:accent-[#ffa270] cursor-pointer flex-shrink-0"
                          />
                          {item.ingredient}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default ShoppingListPage;
