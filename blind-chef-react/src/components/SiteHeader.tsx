import React from 'react';

const SiteHeader: React.FC = () => (
  <header className="text-center py-8 px-4">
    <h1 className="font-heading font-extrabold text-5xl text-chef-strong dark:text-chef-dark-strong tracking-tight leading-tight mb-2">
      The Blind Chef
    </h1>
    <p className="text-chef-muted dark:text-chef-dark-muted text-lg">
      Accessible recipes for everyone
    </p>
  </header>
);

export default SiteHeader;
