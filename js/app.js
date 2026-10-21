// --- Instruction Step Navigation ---
// Roving tabindex on the step checkboxes: only the current step's checkbox is in the
// Tab order, so Tab moves past the whole list in one stop. Arrow keys, Home, and End
// move between steps. The checkbox is the focus target (not the <li>), so there is
// never a focusable element nested inside another one.
const steps = Array.from(document.querySelectorAll('#instruction-steps li'));
const stepBoxes = steps.map((step) => step.querySelector('input[type="checkbox"]'));
const stepList = document.getElementById('instruction-steps');
const announcer = document.getElementById('announcer');
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');
let currentStepIndex = 0;

function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    requestAnimationFrame(() => {
        announcer.textContent = message;
    });
}

if (steps.length > 0 && stepList && stepBoxes.every(Boolean)) {
    stepBoxes.forEach((box, index) => {
        box.tabIndex = index === 0 ? 0 : -1;
        // Clicking a step or tabbing back into the list keeps the roving state in sync
        box.addEventListener('focus', () => setCurrentStep(index));
    });
    steps[0].classList.add('is-current-step');

    stepList.addEventListener('keydown', (event) => {
        const { key } = event;
        let nextIndex;

        if (key === 'ArrowDown' || key === 'ArrowRight') {
            nextIndex = (currentStepIndex + 1) % steps.length;
        } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
            nextIndex = (currentStepIndex - 1 + steps.length) % steps.length;
        } else if (key === 'Home') {
            nextIndex = 0;
        } else if (key === 'End') {
            nextIndex = steps.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        stepBoxes[nextIndex].focus();
        // The checkbox label is read on focus; this adds the position the label leaves out
        announce(`Step ${nextIndex + 1} of ${steps.length}`);
    });
}

function setCurrentStep(nextIndex) {
    if (nextIndex === currentStepIndex) return;
    stepBoxes[currentStepIndex].tabIndex = -1;
    steps[currentStepIndex].classList.remove('is-current-step');

    currentStepIndex = nextIndex;
    stepBoxes[currentStepIndex].tabIndex = 0;
    steps[currentStepIndex].classList.add('is-current-step');
}

// --- ACCESSIBILITY PANEL LOGIC ---
const btnDarkMode = document.getElementById('btn-dark-mode');
const btnHighContrast = document.getElementById('btn-high-contrast');
const btnLargeText = document.getElementById('btn-large-text');
const body = document.body;

// Returns null when nothing is saved or when storage is blocked (private mode, site
// data disabled). Reading localStorage directly can throw and stop the whole script.
function getStoredValue(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function getStoredFlag(key) {
    return getStoredValue(key) === 'true';
}

function setStoredFlag(key, value) {
    try {
        localStorage.setItem(key, String(value));
    } catch {
        // Ignore storage write errors and keep UI behavior functional.
    }
}

if (btnDarkMode) {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedValue = getStoredValue('darkMode');
    let isDark = storedValue !== null ? storedValue === 'true' : systemDark;

    const applyDarkMode = (dark) => {
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
        btnDarkMode.setAttribute('aria-pressed', String(dark));
    };

    if (storedValue !== null) {
        applyDarkMode(isDark);
    } else {
        // No saved preference: follow system, but don't set data-theme so the
        // prefers-color-scheme media query stays in control.
        btnDarkMode.setAttribute('aria-pressed', String(systemDark));
    }

    btnDarkMode.addEventListener('click', () => {
        isDark = !isDark;
        applyDarkMode(isDark);
        setStoredFlag('darkMode', isDark);
        if (announcer) {
            announcer.textContent = '';
            requestAnimationFrame(() => {
                announcer.textContent = isDark ? 'Dark mode on.' : 'Dark mode off.';
            });
        }
    });
}

if (btnHighContrast && btnLargeText) {
    if (getStoredFlag('highContrast')) {
        body.classList.add('high-contrast');
        btnHighContrast.setAttribute('aria-pressed', 'true');
    }

    if (getStoredFlag('largeText')) {
        body.classList.add('large-text');
        btnLargeText.setAttribute('aria-pressed', 'true');
    }

    btnHighContrast.addEventListener('click', () => {
        const isActive = body.classList.toggle('high-contrast');
        btnHighContrast.setAttribute('aria-pressed', String(isActive));
        setStoredFlag('highContrast', isActive);
        if (announcer) {
            announcer.textContent = '';
            requestAnimationFrame(() => {
                announcer.textContent = isActive ? 'High contrast on.' : 'High contrast off.';
            });
        }
    });

    btnLargeText.addEventListener('click', () => {
        const isActive = body.classList.toggle('large-text');
        btnLargeText.setAttribute('aria-pressed', String(isActive));
        setStoredFlag('largeText', isActive);
        if (announcer) {
            announcer.textContent = '';
            requestAnimationFrame(() => {
                announcer.textContent = isActive ? 'Larger text on.' : 'Larger text off.';
            });
        }
    });
}

// --- Checkbox toggling ---
document.querySelectorAll('article section li input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
        checkbox.closest('li').classList.toggle('is-done', checkbox.checked);
    });
});

// --- Mobile Navigation Toggle ---
if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

// --- Serving Size Scaler ---
(function () {
    const scalerInput = document.getElementById('servings-input');
    if (!scalerInput) return;

    const ingredientSpans = document.querySelectorAll(
        '#ingredients-heading ~ ul li label span'
    );

    ingredientSpans.forEach((span) => {
        span.dataset.originalText = span.textContent;
    });

    let announceTimer;

    scalerInput.addEventListener('input', () => {
        const base = parseInt(scalerInput.dataset.base, 10);
        const next = Math.max(1, parseInt(scalerInput.value, 10) || 1);
        const ratio = next / base;
        ingredientSpans.forEach((span) => {
            span.textContent = scaleText(span.dataset.originalText, ratio);
        });

        // The ingredient list changes silently otherwise. Wait for typing to pause so
        // entering "12" announces once, not once for "1" and again for "12".
        clearTimeout(announceTimer);
        announceTimer = setTimeout(() => {
            announce(`Ingredients updated for ${next} serving${next !== 1 ? 's' : ''}.`);
        }, 600);
    });
})();

function parseQty(str) {
    str = str.trim();
    const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)/);
    if (mixed) return +mixed[1] + +mixed[2] / +mixed[3];
    const frac = str.match(/^(\d+)\/(\d+)/);
    if (frac) return +frac[1] / +frac[2];
    const num = str.match(/^\d+(?:\.\d+)?/);
    if (num) return +num[0];
    return null;
}

function formatQty(n) {
    if (n <= 0) return '0';
    const commonFractions = [[1,8],[1,4],[1,3],[3,8],[1,2],[5,8],[2,3],[3,4],[7,8]];
    const whole = Math.floor(n);
    const rem = n - whole;
    if (rem < 0.04) return String(whole);
    if (rem > 0.96) return String(whole + 1);
    let best = null, bestDiff = Infinity;
    for (const [num, den] of commonFractions) {
        const diff = Math.abs(rem - num / den);
        if (diff < bestDiff) { bestDiff = diff; best = [num, den]; }
    }
    if (bestDiff < 0.07) {
        return whole > 0 ? `${whole} ${best[0]}/${best[1]}` : `${best[0]}/${best[1]}`;
    }
    return n.toFixed(1).replace(/\.0$/, '');
}

// --- Recipe Search & Filter (home page only) ---
(function () {
    const searchForm = document.getElementById('search-form');
    if (!searchForm) return;

    const searchInput = document.getElementById('search-input');
    const prepFilter = document.getElementById('prep-time-filter');
    const servesFilter = document.getElementById('serves-filter');
    const recipeItems = document.querySelectorAll('.recipe-grid li[data-title]');
    const noResults = document.getElementById('search-no-results');

    function filterRecipes() {
        const query = searchInput.value.toLowerCase().trim();
        const prep = prepFilter.value;
        const serves = servesFilter.value;
        let visible = 0;

        recipeItems.forEach(item => {
            const titleMatch = !query || item.dataset.title.includes(query);
            const prepMatch = !prep || item.dataset.prep === prep;
            const servesMatch = !serves || item.dataset.serves === serves;
            const show = titleMatch && prepMatch && servesMatch;
            item.hidden = !show;
            if (show) visible++;
        });

        // Sighted users need the empty state too, not just the announcement
        if (noResults) noResults.hidden = visible !== 0;

        announce(visible === recipeItems.length
            ? 'Showing all recipes.'
            : `${visible} recipe${visible !== 1 ? 's' : ''} found.`);
    }

    // Results already update as you type; the Search button runs the same filter so
    // pressing it (or Enter) always gives feedback instead of doing nothing.
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        filterRecipes();
    });
    searchInput.addEventListener('input', filterRecipes);
    prepFilter.addEventListener('change', filterRecipes);
    servesFilter.addEventListener('change', filterRecipes);
})();

// Units that change form with the amount: "1 cup" but "1 1/2 cups", "1/2 cup".
const UNIT_FORMS = {
    cup: 'cups',
    teaspoon: 'teaspoons',
    tablespoon: 'tablespoons',
    clove: 'cloves',
    slice: 'slices',
    stalk: 'stalks',
    packet: 'packets',
    can: 'cans',
};
const UNIT_SINGULAR = Object.fromEntries(
    Object.entries(UNIT_FORMS).map(([singular, plural]) => [plural, singular])
);

// shown is the formatted amount ("1 1/2"), so rounding can't leave "1 cups";
// rest is everything after it, such as " cup granulated sugar"
function matchUnit(shown, rest) {
    const qty = parseQty(shown);
    return rest.replace(/^(\s+)([a-z]+)\b/, (all, space, word) => {
        if (qty > 1 && UNIT_FORMS[word]) return space + UNIT_FORMS[word];
        if (qty <= 1 && UNIT_SINGULAR[word]) return space + UNIT_SINGULAR[word];
        return all;
    });
}

function scaleText(text, ratio) {
    if (ratio === 1) return text;

    const range = text.match(/^(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)\s+to\s+(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)([\s,].*)/);
    if (range) {
        const high = formatQty(parseQty(range[2]) * ratio);
        return `${formatQty(parseQty(range[1]) * ratio)} to ${high}${matchUnit(high, range[3])}`;
    }

    const single = text.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+)([\s,].*)/);
    if (single) {
        const shown = formatQty(parseQty(single[1]) * ratio);
        return `${shown}${matchUnit(shown, single[2])}`;
    }

    return text;
}
