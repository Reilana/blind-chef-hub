// --- Instruction Step Navigation ---
const steps = Array.from(document.querySelectorAll('#instruction-steps li'));
const instructionsSection = document.getElementById('instructions-section');
const announcer = document.getElementById('announcer');
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');
let currentStepIndex = 0;

if (steps.length > 0 && instructionsSection && announcer) {
    steps.forEach((step) => {
        step.setAttribute('tabindex', '-1');
    });

    steps[0].setAttribute('tabindex', '0');
    steps[0].classList.add('is-current-step');

    steps.forEach((step, index) => {
        step.addEventListener('click', () => {
            updateStep(index);
        });
    });

    instructionsSection.addEventListener('keydown', (event) => {
        const { key } = event;
        if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') {
            return;
        }

        event.preventDefault();

        if (key === 'Home') {
            updateStep(0);
            return;
        }

        if (key === 'End') {
            updateStep(steps.length - 1);
            return;
        }

        const delta = key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (currentStepIndex + delta + steps.length) % steps.length;
        updateStep(nextIndex);
    });
}

function updateStep(nextIndex) {
    const previousStep = steps[currentStepIndex];
    if (previousStep) {
        previousStep.setAttribute('tabindex', '-1');
        previousStep.classList.remove('is-current-step');
    }

    currentStepIndex = nextIndex;
    const currentStep = steps[currentStepIndex];

    currentStep.setAttribute('tabindex', '0');
    currentStep.classList.add('is-current-step');
    currentStep.focus();

    if (announcer) {
        announcer.textContent = '';
        requestAnimationFrame(() => {
            announcer.textContent = `Step ${currentStepIndex + 1} of ${steps.length}: ${currentStep.textContent}`;
        });
    }
}

// --- ACCESSIBILITY PANEL LOGIC ---
const btnDarkMode = document.getElementById('btn-dark-mode');
const btnHighContrast = document.getElementById('btn-high-contrast');
const btnLargeText = document.getElementById('btn-large-text');
const body = document.body;

function getStoredFlag(key) {
    try {
        return localStorage.getItem(key) === 'true';
    } catch {
        return false;
    }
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
    const storedValue = localStorage.getItem('darkMode');
    let isDark = storedValue !== null ? storedValue === 'true' : systemDark;

    const applyDarkMode = (dark) => {
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
        btnDarkMode.setAttribute('aria-pressed', String(dark));
    };

    if (storedValue !== null) {
        applyDarkMode(isDark);
    } else {
        // No saved preference — follow system, but don't set data-theme so the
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

    scalerInput.addEventListener('input', () => {
        const base = parseInt(scalerInput.dataset.base, 10);
        const next = Math.max(1, parseInt(scalerInput.value, 10) || 1);
        const ratio = next / base;
        ingredientSpans.forEach((span) => {
            span.textContent = scaleText(span.dataset.originalText, ratio);
        });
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
    const ann = document.getElementById('announcer');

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

        if (ann) {
            ann.textContent = '';
            requestAnimationFrame(() => {
                ann.textContent = visible === recipeItems.length
                    ? 'Showing all recipes.'
                    : `${visible} recipe${visible !== 1 ? 's' : ''} found.`;
            });
        }
    }

    searchForm.addEventListener('submit', e => e.preventDefault());
    searchInput.addEventListener('input', filterRecipes);
    prepFilter.addEventListener('change', filterRecipes);
    servesFilter.addEventListener('change', filterRecipes);
})();

function scaleText(text, ratio) {
    if (ratio === 1) return text;

    const range = text.match(/^(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)\s+to\s+(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)([\s,].*)/);
    if (range) {
        return `${formatQty(parseQty(range[1]) * ratio)} to ${formatQty(parseQty(range[2]) * ratio)}${range[3]}`;
    }

    const mixed = text.match(/^(\d+\s+\d+\/\d+)([\s,].*)/);
    if (mixed) return `${formatQty(parseQty(mixed[1]) * ratio)}${mixed[2]}`;

    const frac = text.match(/^(\d+\/\d+)([\s,].*)/);
    if (frac) return `${formatQty(parseQty(frac[1]) * ratio)}${frac[2]}`;

    const whole = text.match(/^(\d+)([\s,].*)/);
    if (whole) return `${formatQty(parseQty(whole[1]) * ratio)}${whole[2]}`;

    return text;
}
