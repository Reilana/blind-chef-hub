import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavItem } from '../types';
import { FontSize } from '../utils/useAccessibilitySettings';

interface Props {
  links: NavItem[];
  isDark: boolean;
  onToggleDark: () => void;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
  reduceMotion: boolean;
  onToggleReduceMotion: () => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  dyslexiaFont: boolean;
  onToggleDyslexiaFont: () => void;
  lineSpacing: boolean;
  onToggleLineSpacing: () => void;
  underlineLinks: boolean;
  onToggleUnderlineLinks: () => void;
}

const btnBase =
  'text-sm font-bold font-body border-2 border-chef-strong dark:border-chef-dark-strong text-chef-strong dark:text-chef-dark-strong px-4 py-2 rounded hover:bg-chef-strong hover:text-white dark:hover:bg-chef-dark-strong dark:hover:text-white focus:outline-none focus:ring-4 focus:ring-blue-500 transition-colors';

const ToggleSwitch: React.FC<{
  id: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: () => void;
}> = ({ id, label, hint, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4">
    <div>
      <label htmlFor={id} className="text-sm font-bold text-chef-muted dark:text-chef-dark-muted cursor-pointer block">
        {label}
      </label>
      {hint && (
        <p className="text-xs text-chef-border dark:text-chef-dark-border mt-0.5">{hint}</p>
      )}
    </div>
    <button
      id={id}
      role="switch"
      type="button"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ${
        checked
          ? 'bg-chef-strong dark:bg-chef-dark-strong border-chef-strong dark:border-chef-dark-strong'
          : 'bg-chef-border dark:bg-chef-dark-border border-chef-border dark:border-chef-dark-border'
      }`}
    >
      <span className="sr-only">{label}</span>
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

const MainNavigation: React.FC<Props> = ({
  links,
  isDark,
  onToggleDark,
  fontSize,
  onFontSizeChange,
  reduceMotion,
  onToggleReduceMotion,
  highContrast,
  onToggleHighContrast,
  dyslexiaFont,
  onToggleDyslexiaFont,
  lineSpacing,
  onToggleLineSpacing,
  underlineLinks,
  onToggleUnderlineLinks,
}) => {
  const { pathname } = useLocation();
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Main Menu"
        className="flex items-center justify-between flex-wrap gap-3 px-4 pb-4 max-w-4xl mx-auto print:hidden"
      >
        <ul className="flex flex-wrap gap-1 list-none m-0 p-0">
          {links.map((link) => {
            const isCurrent = pathname === link.path;
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-block font-bold font-body px-3 py-2 rounded border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 no-underline
                    ${isCurrent
                      ? 'text-chef-strong dark:text-chef-dark-strong bg-chef-surface dark:bg-chef-dark-surface border-chef-border dark:border-chef-dark-border'
                      : 'text-chef-strong dark:text-chef-dark-strong border-transparent hover:bg-chef-surface hover:border-chef-border dark:hover:bg-chef-dark-surface dark:hover:border-chef-dark-border'
                    }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={btnBase}
          >
            {isDark ? '☀ Light' : '☾ Dark'}
          </button>

          <button
            onClick={() => setPanelOpen((v) => !v)}
            aria-expanded={panelOpen}
            aria-controls="a11y-panel"
            aria-label="Accessibility settings"
            className={btnBase}
          >
            Aa
          </button>
        </div>
      </nav>

      {/* Accessibility settings panel */}
      {panelOpen && (
        <section
          id="a11y-panel"
          aria-label="Accessibility settings"
          className="mx-4 mb-4 bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-xl p-5 space-y-5 print:hidden"
        >
          <h2 className="font-heading text-lg text-chef-strong dark:text-chef-dark-strong">
            Accessibility Settings
          </h2>

          {/* Font size */}
          <div>
            <p className="text-sm font-bold text-chef-muted dark:text-chef-dark-muted mb-2">
              Text size
            </p>
            <div className="flex gap-2" role="group" aria-label="Choose text size">
              {(
                [
                  { value: 'normal', label: 'A',   desc: 'Normal text size'  },
                  { value: 'large',  label: 'A+',  desc: 'Large text size'   },
                  { value: 'xl',     label: 'A++', desc: 'Extra-large text'  },
                ] as const
              ).map(({ value, label, desc }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onFontSizeChange(value)}
                  aria-pressed={fontSize === value}
                  aria-label={desc}
                  className={`min-h-[44px] px-4 py-2 font-bold rounded-lg border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ${
                    fontSize === value
                      ? 'bg-chef-strong dark:bg-chef-dark-strong text-white border-chef-strong dark:border-chef-dark-strong'
                      : 'bg-white dark:bg-[#1b1714] text-chef-muted dark:text-chef-dark-muted border-chef-border dark:border-chef-dark-border hover:border-chef-strong dark:hover:border-chef-dark-strong'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-4 max-w-xs">
            <ToggleSwitch
              id="toggle-reduce-motion"
              label="Reduce motion"
              hint="Disables animations and transitions"
              checked={reduceMotion}
              onChange={onToggleReduceMotion}
            />
            <ToggleSwitch
              id="toggle-high-contrast"
              label="High contrast"
              hint="Maximum colour contrast for readability"
              checked={highContrast}
              onChange={onToggleHighContrast}
            />
            <ToggleSwitch
              id="toggle-dyslexia-font"
              label="Dyslexia-friendly font"
              hint="Switches to Atkinson Hyperlegible"
              checked={dyslexiaFont}
              onChange={onToggleDyslexiaFont}
            />
            <ToggleSwitch
              id="toggle-line-spacing"
              label="Increase line spacing"
              hint="More space between lines of text"
              checked={lineSpacing}
              onChange={onToggleLineSpacing}
            />
            <ToggleSwitch
              id="toggle-underline-links"
              label="Underline all links"
              hint="Makes links visible without relying on colour"
              checked={underlineLinks}
              onChange={onToggleUnderlineLinks}
            />
          </div>
        </section>
      )}
    </>
  );
};

export default MainNavigation;
