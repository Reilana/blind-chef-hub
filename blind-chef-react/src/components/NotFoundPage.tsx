import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../utils/usePageMeta';

const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found — The Blind Chef',
    description:
      "The page you're looking for doesn't exist. Head back to The Blind Chef's accessible recipe collection.",
  });
  return (
  <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8">
    <div className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-2xl shadow-lg p-10 text-center">
      <p className="font-heading text-8xl font-extrabold text-chef-border dark:text-chef-dark-border mb-4">
        404
      </p>
      <h1 className="font-heading font-bold text-3xl text-chef-strong dark:text-chef-dark-strong mb-3">
        Page not found
      </h1>
      <p className="text-chef-muted dark:text-chef-dark-muted text-lg mb-8">
        The page you're looking for doesn't exist — it may have moved or the URL may be wrong.
      </p>
      <Link
        to="/"
        className="inline-flex items-center min-h-[44px] px-8 py-3 rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong bg-chef-strong dark:bg-chef-dark-strong text-white font-bold font-body hover:bg-transparent hover:text-chef-strong dark:hover:bg-transparent dark:hover:text-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
      >
        Go to home
      </Link>
    </div>
  </main>
  );
};

export default NotFoundPage;
