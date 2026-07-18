/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'serif'],
        body: ['Manrope', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        chef: {
          // Light-mode colors reference CSS variables so high-contrast mode can override them
          bg:      'var(--chef-bg)',
          bgtop:   'var(--chef-bgtop)',
          surface: 'var(--chef-surface)',
          accent:  'var(--chef-accent)',
          strong:  'var(--chef-strong)',
          muted:   'var(--chef-muted)',
          border:  'var(--chef-border)',
          // Dark-mode colors also use CSS vars so high-contrast can override them too
          'dark-bg':      'var(--chef-dark-bg)',
          'dark-surface': 'var(--chef-dark-surface)',
          'dark-accent':  'var(--chef-dark-accent)',
          'dark-strong':  'var(--chef-dark-strong)',
          'dark-muted':   'var(--chef-dark-muted)',
          'dark-border':  'var(--chef-dark-border)',
        },
      },
    },
  },
  plugins: [],
};
