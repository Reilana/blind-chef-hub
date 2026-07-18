import React from 'react';
import { Link } from 'react-router-dom';
import { ALL_RECIPES } from '../data/recipes';
import RecipeList from './RecipesList';
import { useRecentlyViewed } from '../utils/useRecentlyViewed';
import { usePageMeta } from '../utils/usePageMeta';

const FEATURED_IDS = ['pancakes', 'chicken-tikka-masala', 'shakshuka', 'guacamole'];
const featuredRecipes = ALL_RECIPES.filter((r) => FEATURED_IDS.includes(r.id));

const HomePage: React.FC = () => {
  usePageMeta({
    title: 'The Blind Chef — Accessible Recipes for Everyone',
    description:
      'Step-by-step recipes designed for screen readers, keyboard navigation, and high-contrast display — accessible cooking for everyone.',
  });
  const { recentIds } = useRecentlyViewed();
  const recentRecipes = recentIds
    .map((id) => ALL_RECIPES.find((r) => r.id === id))
    .filter(Boolean) as typeof ALL_RECIPES;

  return (
    <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 py-8">

      <section
        aria-labelledby="hero-heading"
        className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-2xl shadow-lg text-center px-8 py-14 mb-12"
      >
        <h2
          id="hero-heading"
          className="font-heading font-extrabold text-4xl sm:text-5xl text-chef-strong dark:text-chef-dark-strong leading-tight mb-4"
        >
          Cooking made accessible for everyone
        </h2>
        <p className="text-chef-muted dark:text-chef-dark-muted text-lg max-w-2xl mx-auto mb-8">
          Step-by-step recipes designed with clarity, screen readers, and keyboard navigation
          in mind — so anyone can cook with confidence.
        </p>
        <Link
          to="/recipes"
          className="inline-flex items-center min-h-[44px] px-8 py-3 rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong bg-chef-strong dark:bg-chef-dark-strong text-white font-bold font-body text-base hover:bg-transparent hover:text-chef-strong dark:hover:bg-transparent dark:hover:text-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
        >
          Browse All Recipes
        </Link>
      </section>

      {/* Recently Viewed */}
      {recentRecipes.length > 0 && (
        <section aria-labelledby="recent-heading" className="mb-12">
          <h2
            id="recent-heading"
            className="font-heading text-3xl text-chef-strong dark:text-chef-dark-strong mb-6"
          >
            Recently Viewed
          </h2>
          <RecipeList recipes={recentRecipes} />
        </section>
      )}

      <section aria-labelledby="featured-heading">
        <h2
          id="featured-heading"
          className="font-heading text-3xl text-chef-strong dark:text-chef-dark-strong mb-6"
        >
          Featured Recipes
        </h2>
        <RecipeList recipes={featuredRecipes} />
      </section>

    </main>
  );
};

export default HomePage;
