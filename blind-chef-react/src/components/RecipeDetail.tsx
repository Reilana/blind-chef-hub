import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ALL_RECIPES } from '../data/recipes';
import { scaleText } from '../utils/scaleText';
import { usePageMeta } from '../utils/usePageMeta';
import { useRecipeProgress } from '../utils/useRecipeProgress';
import { useFavorites } from '../utils/useFavorites';
import { useRecentlyViewed } from '../utils/useRecentlyViewed';
import { useShoppingList } from '../utils/useShoppingList';
import { useRecipeNotes } from '../utils/useRecipeNotes';
import { useUnitPreference } from '../utils/useUnitPreference';
import { convertToMetric } from '../utils/convertUnits';
import RecipeTimer from './RecipeTimer';
import RecipeList from './RecipesList';
import CookingMode from './CookingMode';

function parseMins(t: string): number {
  return parseInt(t, 10) || 0;
}

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = ALL_RECIPES.find((r) => r.id === id);

  usePageMeta({
    title: recipe ? `${recipe.title} — The Blind Chef` : 'Recipe Not Found — The Blind Chef',
    description: recipe?.description ?? 'Accessible step-by-step recipe from The Blind Chef.',
  });

  const { checkedIngredients, checkedSteps, toggleIngredient, toggleStep, clearProgress } =
    useRecipeProgress(id ?? '');
  const { favorites, toggle: toggleFavorite } = useFavorites();
  const { addRecent } = useRecentlyViewed();
  const { addIngredients, items: listItems } = useShoppingList();
  const { notes, setNotes } = useRecipeNotes(id ?? '');
  const { unitSystem, toggleUnits } = useUnitPreference();

  const [servings,    setServings]    = useState<number>(recipe?.servings ?? 1);
  const [addedMsg,    setAddedMsg]    = useState('');
  const [sharedMsg,   setSharedMsg]   = useState('');
  const [cookingMode, setCookingMode] = useState(false);

  useEffect(() => {
    if (id) addRecent(id);
  }, [id, addRecent]);

  // Press F to toggle favorite (when not focused on a text input)
  useEffect(() => {
    if (!recipe) return;
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(tag)) return;
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFavorite(recipe.id);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [recipe, toggleFavorite]);

  if (!recipe) {
    return (
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8">
        <p role="alert" className="text-chef-muted dark:text-chef-dark-muted text-lg">
          Recipe not found.{' '}
          <Link to="/recipes" className="text-chef-strong dark:text-chef-dark-strong font-bold underline">
            Back to all recipes
          </Link>
        </p>
      </main>
    );
  }

  const isFav         = favorites.has(recipe.id);
  const ratio         = servings / recipe.servings;
  const prepMins      = parseMins(recipe.prepTime);
  const cookMins      = parseMins(recipe.cookTime);
  const alreadyInList = listItems.some((i) => i.recipeId === recipe.id);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: recipe.title, text: recipe.description, url });
      } else {
        await navigator.clipboard.writeText(url);
        setSharedMsg('Link copied!');
        setTimeout(() => setSharedMsg(''), 3000);
      }
    } catch {
      // user cancelled — do nothing
    }
  };

  const handleAddToList = () => {
    const scaled = recipe.ingredients.map((ing) => scaleText(ing, ratio));
    addIngredients(recipe.id, recipe.title, scaled);
    setAddedMsg(alreadyInList ? 'Shopping list updated!' : 'Added to shopping list!');
    setTimeout(() => setAddedMsg(''), 3000);
  };

  const displayIngredient = (raw: string) => {
    const scaled = scaleText(raw, ratio);
    return unitSystem === 'metric' ? convertToMetric(scaled) : scaled;
  };

  const displayStep = (step: string) =>
    unitSystem === 'metric' ? convertToMetric(step) : step;

  // Related recipes: prioritise same category, then matching tags, exclude self
  const related = ALL_RECIPES
    .filter((r) => r.id !== recipe.id)
    .sort((a, b) => {
      const score = (r: typeof recipe) =>
        (r.category === recipe.category ? 2 : 0) +
        recipe.tags.filter((t) => r.tags.includes(t)).length;
      return score(b) - score(a);
    })
    .slice(0, 3);

  return (
    <>
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 print:hidden">
          <Link
            to="/recipes"
            className="font-bold font-body text-chef-strong dark:text-chef-dark-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
          >
            &larr; Back to all recipes
          </Link>

          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex gap-4 text-sm">
              <a
                href="#ingredients"
                className="font-bold text-chef-strong dark:text-chef-dark-strong underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
              >
                Jump to Ingredients
              </a>
              <a
                href="#steps"
                className="font-bold text-chef-strong dark:text-chef-dark-strong underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
              >
                Jump to Steps
              </a>
            </div>

            <button
              type="button"
              onClick={() => setCookingMode(true)}
              className="min-h-[44px] px-5 py-2 text-sm font-bold rounded-lg bg-[#9f2f14] dark:bg-[#ffa270] text-white dark:text-[#161311] hover:bg-[#7a220f] dark:hover:bg-[#ffb899] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors"
            >
              Start Cooking
            </button>
          </div>
        </div>

        <article
          aria-labelledby="recipe-title"
          className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-2xl shadow-lg p-6 sm:p-10 mb-8"
        >
          {/* ── Header ── */}
          <header className="mb-8">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h1
                id="recipe-title"
                className="font-heading font-bold text-4xl text-chef-strong dark:text-chef-dark-strong leading-tight"
              >
                {recipe.title}
              </h1>

              <div className="flex items-center gap-2 flex-shrink-0 print:hidden">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share this recipe"
                  className="text-sm font-bold text-chef-muted dark:text-chef-dark-muted hover:text-chef-strong dark:hover:text-chef-dark-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded px-2 py-1 transition-colors"
                >
                  Share
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(recipe.id)}
                  aria-pressed={isFav}
                  aria-label={isFav ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
                  title="Press F to toggle"
                  className="text-3xl leading-none text-chef-accent dark:text-chef-dark-accent hover:scale-110 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
                >
                  {isFav ? '♥' : '♡'}
                </button>
              </div>
            </div>

            <p className="text-chef-muted dark:text-chef-dark-muted text-lg mb-4">
              {recipe.description}
            </p>

            {recipe.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#edf7ed] dark:bg-[#1a2e1a] border border-[#a3c9a3] dark:border-[#3a5a3a] text-[#2d5a2d] dark:text-[#7ec87e] px-3 py-1 rounded-full text-xs font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#fff4d7] dark:bg-[#312821] border border-chef-border dark:border-chef-dark-border rounded-xl p-4 mb-4">
              {[
                { label: 'Prep time',  value: recipe.prepTime },
                { label: 'Cook time',  value: recipe.cookTime },
                { label: 'Servings',   value: String(servings) },
                { label: 'Difficulty', value: recipe.difficulty },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="text-xs font-bold uppercase tracking-widest text-chef-muted dark:text-chef-dark-muted">
                    {label}
                  </dt>
                  <dd className="font-bold text-chef-strong dark:text-chef-dark-strong">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Servings scaler + shopping list */}
            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <label
                htmlFor="servings-input"
                className="text-xs font-bold uppercase tracking-widest text-chef-muted dark:text-chef-dark-muted"
              >
                Adjust servings
              </label>
              <input
                id="servings-input"
                type="number"
                min={1}
                max={99}
                value={servings}
                onChange={(e) => setServings(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center border-2 border-chef-border dark:border-chef-dark-border rounded-lg px-2 py-1 font-bold text-chef-strong dark:text-chef-dark-strong bg-white dark:bg-[#1b1714] focus:outline-none focus:ring-4 focus:ring-[#9f2f14] dark:focus:ring-[#ffa270]"
              />

              <button
                type="button"
                onClick={handleAddToList}
                className="min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg border-2 border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted hover:border-chef-strong dark:hover:border-chef-dark-strong hover:text-chef-strong dark:hover:text-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
              >
                🛒 {alreadyInList ? 'Update shopping list' : 'Add to shopping list'}
              </button>

              <button
                type="button"
                onClick={clearProgress}
                className="ml-auto text-xs text-chef-muted dark:text-chef-dark-muted underline hover:text-chef-strong dark:hover:text-chef-dark-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
              >
                Reset progress
              </button>
            </div>

            {/* Shopping list / share feedback */}
            <p aria-live="polite" className="mt-2 text-sm font-bold text-green-600 dark:text-green-400 print:hidden">
              {addedMsg || sharedMsg}
            </p>
          </header>

          {/* ── Ingredients ── */}
          <section
            id="ingredients"
            aria-labelledby="ingredients-heading"
            className="mb-6 bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2
                id="ingredients-heading"
                className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong"
              >
                Ingredients
              </h2>
              <button
                type="button"
                onClick={toggleUnits}
                aria-pressed={unitSystem === 'metric'}
                aria-label={unitSystem === 'metric' ? 'Switch to US units' : 'Switch to metric units'}
                className="text-xs font-bold px-3 py-1 rounded-full border-2 border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted hover:border-chef-strong dark:hover:border-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 print:hidden"
              >
                {unitSystem === 'metric' ? 'Metric' : 'US cups'}
              </button>
            </div>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>
                  <label
                    className={`flex items-center gap-3 cursor-pointer transition-colors ${
                      checkedIngredients.has(index)
                        ? 'line-through text-chef-border dark:text-chef-dark-border'
                        : 'text-chef-muted dark:text-chef-dark-muted'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checkedIngredients.has(index)}
                      onChange={() => toggleIngredient(index)}
                      className="w-5 h-5 accent-[#9f2f14] dark:accent-[#ffa270] cursor-pointer flex-shrink-0 print:hidden"
                    />
                    {displayIngredient(ingredient)}
                  </label>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Instructions ── */}
          <section
            id="steps"
            aria-labelledby="instructions-heading"
            className="mb-6 bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border rounded-xl p-6"
          >
            <h2
              id="instructions-heading"
              className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-4"
            >
              Instructions
            </h2>
            <ol className="space-y-4">
              {recipe.steps.map((step, index) => (
                <li key={index} className={checkedSteps.has(index) ? 'opacity-50' : ''}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedSteps.has(index)}
                      onChange={() => toggleStep(index)}
                      className="mt-1 w-5 h-5 accent-[#9f2f14] dark:accent-[#ffa270] cursor-pointer flex-shrink-0 print:hidden"
                    />
                    <span className={checkedSteps.has(index) ? 'line-through text-chef-border dark:text-chef-dark-border' : 'text-chef-muted dark:text-chef-dark-muted'}>
                      <span className="font-bold text-chef-strong dark:text-chef-dark-strong mr-2">
                        Step {index + 1}.
                      </span>
                      {displayStep(step)}
                    </span>
                  </label>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Personal Notes ── */}
          <section
            aria-labelledby="notes-heading"
            className="mb-6 bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border rounded-xl p-6 print:hidden"
          >
            <h2
              id="notes-heading"
              className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-3"
            >
              My Notes
            </h2>
            <label htmlFor="recipe-notes" className="sr-only">
              Personal notes for {recipe.title}
            </label>
            <textarea
              id="recipe-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your own notes, substitutions, or tips..."
              rows={4}
              className="w-full bg-chef-surface dark:bg-[#231d18] border border-chef-border dark:border-chef-dark-border rounded-lg p-3 text-chef-muted dark:text-chef-dark-muted placeholder-chef-border dark:placeholder-chef-dark-border focus:outline-none focus:ring-4 focus:ring-[#9f2f14] dark:focus:ring-[#ffa270] resize-y text-sm"
            />
            {notes && (
              <p className="mt-2 text-xs text-chef-border dark:text-chef-dark-border">
                Notes are saved automatically and stay private on this device.
              </p>
            )}
          </section>

          {/* ── Timer ── */}
          <RecipeTimer prepMins={prepMins} cookMins={cookMins} />
        </article>

        {/* ── Related Recipes ── */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-4">
            <h2
              id="related-heading"
              className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-4"
            >
              You might also like
            </h2>
            <RecipeList recipes={related} />
          </section>
        )}
      </main>

      {/* Cooking mode overlay — fixed full-screen, rendered outside <main> */}
      {cookingMode && (
        <CookingMode recipe={recipe} onClose={() => setCookingMode(false)} />
      )}
    </>
  );
};

export default RecipeDetail;
