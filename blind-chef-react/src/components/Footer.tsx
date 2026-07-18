import React from 'react';

const Footer: React.FC = () => (
  <footer className="mt-16 border-t border-chef-border dark:border-chef-dark-border">
    <div className="max-w-5xl mx-auto px-4 py-8 text-center">
      <p className="text-chef-muted dark:text-chef-dark-muted text-sm mb-2">
        &copy; 2026 The Blind Chef. All rights reserved.
      </p>
      <p className="text-chef-muted dark:text-chef-dark-muted text-sm">
        Made by{' '}
        <a
          href="https://allie.me"
          target="_blank"
          rel="noreferrer"
          className="font-bold text-chef-strong dark:text-chef-dark-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
        >
          Allie
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
