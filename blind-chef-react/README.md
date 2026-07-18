# The Blind Chef

An accessibility-first recipe app built by a low-vision developer — designed from the ground up for screen readers, keyboard navigation, and high-contrast display.

**Live:** _add your Netlify URL here_  
**Developer:** [Allie Clark](https://allie.me)

---

## Why this exists

Most recipe sites are inaccessible. Small fonts, low-contrast colours, no keyboard support, and zero consideration for screen readers make cooking harder for people with visual impairments. This project is a personal response to that gap — built after vision loss, by someone who needed it.

Accessibility wasn't retrofitted here. It was the primary design constraint from day one.

---

## Key accessibility decisions

### CSS custom properties for theming
All colour tokens (`chef-strong`, `chef-muted`, etc.) reference CSS variables rather than hard-coded values. High-contrast mode works by overriding only the variables — zero component changes required. The same pattern means dark mode and high-contrast compose correctly together without a combinatorial explosion of class checks.

```css
/* Normal */
:root { --chef-strong: #7a220f; }

/* High-contrast overrides only the variables — nothing else changes */
html.high-contrast:not(.dark) { --chef-strong: #000000; }
html.high-contrast.dark       { --chef-dark-strong: #ffffff; }
```

### Font scaling via the `<html>` element
Rather than patching individual components, font-size is set on `<html>` so every `rem`-based Tailwind utility scales automatically. Three levels: normal (16px), large (112.5%), extra-large (125%).

### Route change announcer
React SPAs don't trigger the browser's built-in page announcement on navigation. A `<RouteAnnouncer>` component watches `useLocation`, waits for `usePageMeta` to update `document.title`, then announces the new page title through an `aria-live="polite"` region — the fix most SPA developers never ship.

### Reduce motion via CSS, not JavaScript
```css
html.reduce-motion *,
html.reduce-motion *::before,
html.reduce-motion *::after {
  animation-duration:  0.001ms !important;
  transition-duration: 0.001ms !important;
}
```
One CSS rule covers every animation and transition in the app, including third-party components, without touching a single component.

### `key={id}` on the recipe detail route
Navigating from `/recipe/pancakes` to `/recipe/guacamole` without remounting would leave `useState` initializers stale. A wrapper component with `key={id}` forces a full React remount on recipe change — simple, correct, zero side effects.

### Wake Lock API in cooking mode
Cooking mode requests `navigator.wakeLock.request('screen')` so the device doesn't lock mid-recipe. Released automatically on unmount. Fails gracefully on unsupported browsers — the feature still works, the screen just might lock.

---

## Features

### Recipes
- 30 recipes across Breakfast, Lunch, Dinner, Dessert, and Snack
- Cultural range: Indian, Italian, Mexican, Thai, Middle Eastern, Greek, West African
- Dietary tags: Vegan, Vegetarian, Gluten-Free, Dairy-Free, Quick
- Serving scaler — fraction-aware math adjusts quantities in real time
- US / metric unit toggle — converts cups/tbsp/oz/lb to ml/g/kg and °F to °C
- Ingredient and step checklists — progress persisted per recipe in `localStorage`

### Cooking mode
Full-screen step-by-step overlay with large text, arrow-key navigation, a progress bar, and Wake Lock to keep the screen on. Escape exits. Works on all screen sizes.

### Personal notes
Per-recipe textarea, auto-saved to `localStorage`. Private to the device.

### Shopping list
Add ingredients from any recipe (scaled to current servings). Items group by recipe. Check off as you shop. Copy to clipboard. Persists across sessions.

### Search & filtering
- Text search with live `aria-live` result count
- Category, difficulty, and dietary tag filters — all combine
- Saved (favorites) filter
- Press `/` anywhere on the recipes page to jump to the search input

### Favorites
Heart toggle on every recipe card and detail page. Press `F` on a recipe page to toggle without reaching for the mouse. Persists to `localStorage`.

### Recently viewed
Home page shows the last 4 visited recipes — useful for returning to a recipe mid-cook.

### Accessibility settings panel
All preferences persist to `localStorage` and apply site-wide:

| Setting | Mechanism |
|---|---|
| Text size (3 levels) | `font-size` on `<html>` — scales all `rem` utilities |
| Dark mode | `dark` class on `<html>` — Tailwind `dark:` variants |
| High contrast | CSS variable overrides on `<html>` |
| Reduce motion | Single CSS rule on `<html>` |
| Dyslexia-friendly font | Switches to Atkinson Hyperlegible; adds letter/word spacing |
| Increase line spacing | `line-height: 1.9` on body text elements |
| Underline all links | `text-decoration: underline` — colour-independent link affordance |

### Keyboard shortcuts
| Key | Action |
|---|---|
| `/` | Focus search input (recipes page) |
| `F` | Toggle favorite (recipe detail) |
| `←` `→` | Navigate steps (cooking mode) |
| `Esc` | Exit cooking mode |

### Sharing
Share button on every recipe — uses the native OS share sheet via the Web Share API on supported devices, falls back to copying the URL to clipboard.

### PWA
Service worker caches the shell for offline use. `manifest.json` configured for home-screen install on mobile.

---

## Testing

```bash
# Unit tests (Jest + React Testing Library) — 35 tests
npm test

# End-to-end tests (Playwright, Chromium) — 52 tests
# Starts the dev server automatically
npm run test:e2e

# Accessibility audit (pa11y-ci, WCAG 2.0 AA) — 6 routes
# Starts the dev server automatically
npm run test:a11y
```

axe-core runs automatically in development (`npm start`) and logs violations to the browser console as you build.

---

## Tech stack

| Technology | Purpose |
|---|---|
| React 19 + TypeScript | UI and type safety |
| React Router v7 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling with `dark:`, `print:`, `focus-visible:` variants |
| Create React App | Build tooling |
| Playwright | End-to-end tests |
| pa11y-ci | Automated WCAG 2.0 AA audits |
| axe-core/react | Dev-time accessibility linting |

---

## Project structure

```
src/
├── components/
│   ├── AboutPage.tsx
│   ├── CookingMode.tsx       # Full-screen step-by-step overlay (Wake Lock API)
│   ├── Footer.tsx
│   ├── HomePage.tsx          # Hero + recently viewed + featured recipes
│   ├── MainNavigation.tsx    # Nav + accessibility settings panel
│   ├── NotFoundPage.tsx
│   ├── RecipeDetail.tsx      # Detail, scaler, checklist, notes, share, cooking mode
│   ├── RecipesList.tsx       # Recipe cards with favorites
│   ├── RecipeSearch.tsx      # Search, filters, tag pills
│   ├── RecipeTimer.tsx       # Countdown timer with progress bar
│   ├── RouteAnnouncer.tsx    # Screen reader page-change announcements
│   ├── ShoppingListPage.tsx  # Shopping list grouped by recipe
│   └── SiteHeader.tsx
├── data/
│   └── recipes.ts            # 30 recipes with ingredients, steps, tags
├── utils/
│   ├── convertUnits.ts       # US → metric conversion (cups, oz, °F, etc.)
│   ├── scaleText.ts          # Fraction-aware ingredient quantity scaler
│   ├── useAccessibilitySettings.ts
│   ├── useFavorites.ts
│   ├── usePageMeta.ts        # Sets title + OG meta tags per route
│   ├── useRecipeNotes.ts
│   ├── useRecipeProgress.ts
│   ├── useRecentlyViewed.ts
│   ├── useShoppingList.ts
│   └── useUnitPreference.ts
├── types.ts
└── App.tsx                   # Routes, dark mode, layout

e2e/                          # Playwright tests (52)
public/
├── _redirects                # Netlify SPA fallback
├── manifest.json             # PWA manifest
└── service-worker.js         # Offline caching
```

---

## Running locally

```bash
cd blind-chef-react
npm install
npm start        # http://localhost:3000
npm run build    # production build → build/
```

---

## Deploying to Netlify

`netlify.toml` is already configured. Connect the repo on [netlify.com](https://netlify.com), set the base directory to `blind-chef-react`, and deploy. The `_redirects` file and `netlify.toml` both handle the SPA routing fallback so deep links work after a hard refresh.

---

## About

Built by [Allie Clark](https://allie.me) — a developer learning accessible web development after vision loss. This project is proof that vision loss doesn't have to mean leaving the kitchen, or the web, behind.
