import React from 'react';
import MainNavigation from './components/MainNavigation';
import { NavItem } from './types';

function App() {
  // Here is your data - easy to read and manage!
  const myLinks: NavItem[] = [
    { label: 'Home', path: '/' },
    { label: 'Recipes', path: '/recipes' },
    { label: 'About Blind Chef', path: '/about' },
  ];

  return (
    <div className="App">
      <MainNavigation links={myLinks} />
      <main className="p-8">
        <h1>Welcome to the Blind Chef Hub</h1>
        <p>Your journey to accessible cooking starts here.</p>
      </main>
    </div>
  );
}

export default App;
