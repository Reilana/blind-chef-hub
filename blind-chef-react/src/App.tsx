import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import MainNavigation from './components/MainNavigation';
import RouteAnnouncer from './components/RouteAnnouncer';
import SiteHeader from './components/SiteHeader';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import NotFoundPage from './components/NotFoundPage';
import RecipeList from './components/RecipesList';
import RecipeSearch from './components/RecipeSearch';
import RecipeDetail from './components/RecipeDetail';
import ShoppingListPage from './components/ShoppingListPage';
import { NavItem, Recipe, RecipeTag } from './types';
import { ALL_RECIPES } from './data/recipes';
import { usePageMeta } from './utils/usePageMeta';
import { useFavorites } from './utils/useFavorites';
import { useAccessibilitySettings } from './utils/useAccessibilitySettings';

const NAV_LINKS: NavItem[] = [
  { label: 'Home',          path: '/' },
  { label: 'Recipes',       path: '/recipes' },
  { label: 'Shopping List', path: '/shopping-list' },
  { label: 'About',         path: '/about' },
];

function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('darkMode', String(isDark));
  }, [isDark]);

  return [isDark, setIsDark] as const;
}

function RecipeDetailRoute() {
  const { id } = useParams<{ id: string }>();
  return <RecipeDetail key={id} />;
}

function RecipesListPage() {
  usePageMeta({
    title: 'All Recipes — The Blind Chef',
    description:
      'Browse 30 accessible recipes across Breakfast, Lunch, Dinner, Dessert, and Snack — filter by category, difficulty, and dietary need.',
  });
  const [searchQuery, setSearchQuery]               = useState('');
  const [selectedCategory, setSelectedCategory]     = useState<Recipe['category'] | ''>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Recipe['difficulty'] | ''>('');
  const [selectedTags, setSelectedTags]             = useState<RecipeTag[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly]   = useState(false);
  const { favorites, toggle: toggleFavorite }       = useFavorites();

  // Press "/" to focus the search input (keyboard shortcut)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (e.key === '/') {
        e.preventDefault();
        document.getElementById('recipe-search')?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const filteredRecipes = ALL_RECIPES.filter((recipe) => {
    const matchesSearch     = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory   = selectedCategory === '' || recipe.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === '' || recipe.difficulty === selectedDifficulty;
    const matchesTags       = selectedTags.every((tag) => recipe.tags.includes(tag));
    const matchesFavorites  = !showFavoritesOnly || favorites.has(recipe.id);
    return matchesSearch && matchesCategory && matchesDifficulty && matchesTags && matchesFavorites;
  });

  return (
    <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-heading font-bold text-4xl text-chef-strong dark:text-chef-dark-strong mb-2 text-center">
        All Recipes
      </h1>
      <p className="text-chef-muted dark:text-chef-dark-muted mb-6 text-center">
        Browse our collection of accessible, step-by-step recipes.
        <span className="ml-2 text-xs text-chef-border dark:text-chef-dark-border hidden sm:inline">
          Press <kbd className="font-mono bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border px-1 rounded">/</kbd> to search
        </span>
      </p>

      <RecipeSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        selectedTags={selectedTags}
        onTagsChange={setSelectedTags}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesOnly={() => setShowFavoritesOnly((v) => !v)}
        favoritesCount={favorites.size}
      />

      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {filteredRecipes.length === 0
          ? 'No recipes found.'
          : `${filteredRecipes.length} recipe${filteredRecipes.length === 1 ? '' : 's'} found.`}
      </p>

      {filteredRecipes.length === 0 ? (
        <p className="text-chef-muted dark:text-chef-dark-muted p-4" role="status">
          No recipes match your search. Try a different name or category.
        </p>
      ) : (
        <RecipeList
          recipes={filteredRecipes}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </main>
  );
}

function App() {
  const [isDark, setIsDark] = useDarkMode();
  const {
    fontSize,       setFontSize,
    reduceMotion,   setReduceMotion,
    highContrast,   setHighContrast,
    dyslexiaFont,   setDyslexiaFont,
    lineSpacing,    setLineSpacing,
    underlineLinks, setUnderlineLinks,
  } = useAccessibilitySettings();

  const bgStyle = highContrast
    ? { background: isDark ? '#000000' : '#ffffff' }
    : isDark
      ? { background: 'linear-gradient(180deg, #221b17 0%, #161311 35%, #161311 100%)' }
      : { background: 'radial-gradient(1200px 500px at 10% -10%, rgba(159,47,20,0.14), transparent 55%), radial-gradient(900px 380px at 95% 2%, rgba(130,103,56,0.18), transparent 45%), linear-gradient(180deg, #ebe4d5 0%, #f8f6ef 35%, #f8f6ef 100%)' };

  return (
    <BrowserRouter>
      <RouteAnnouncer />
      <div className="min-h-screen font-body transition-colors duration-200" style={bgStyle}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:font-bold focus:rounded-lg focus:outline-none print:hidden"
        >
          Skip to main content
        </a>

        <div className="max-w-4xl mx-auto px-4 pt-6 print:hidden">
          <SiteHeader />
          <MainNavigation
            links={NAV_LINKS}
            isDark={isDark}
            onToggleDark={() => setIsDark(!isDark)}
            fontSize={fontSize}
            onFontSizeChange={setFontSize}
            reduceMotion={reduceMotion}
            onToggleReduceMotion={() => setReduceMotion(!reduceMotion)}
            highContrast={highContrast}
            onToggleHighContrast={() => setHighContrast(!highContrast)}
            dyslexiaFont={dyslexiaFont}
            onToggleDyslexiaFont={() => setDyslexiaFont(!dyslexiaFont)}
            lineSpacing={lineSpacing}
            onToggleLineSpacing={() => setLineSpacing(!lineSpacing)}
            underlineLinks={underlineLinks}
            onToggleUnderlineLinks={() => setUnderlineLinks(!underlineLinks)}
          />
        </div>

        <Routes>
          <Route path="/"              element={<HomePage />} />
          <Route path="/recipes"       element={<RecipesListPage />} />
          <Route path="/recipe/:id"    element={<RecipeDetailRoute />} />
          <Route path="/shopping-list" element={<ShoppingListPage />} />
          <Route path="/about"         element={<AboutPage />} />
          <Route path="*"              element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
