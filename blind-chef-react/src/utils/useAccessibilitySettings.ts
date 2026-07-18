import { useState, useEffect } from 'react';

export type FontSize = 'normal' | 'large' | 'xl';

function readBool(key: string): boolean {
  return localStorage.getItem(key) === 'true';
}

export function useAccessibilitySettings() {
  const [fontSize,       setFontSize]       = useState<FontSize>(() => (localStorage.getItem('a11y-fontSize') as FontSize) || 'normal');
  const [reduceMotion,   setReduceMotion]   = useState(() => readBool('a11y-reduceMotion'));
  const [highContrast,   setHighContrast]   = useState(() => readBool('a11y-highContrast'));
  const [dyslexiaFont,   setDyslexiaFont]   = useState(() => readBool('a11y-dyslexiaFont'));
  const [lineSpacing,    setLineSpacing]    = useState(() => readBool('a11y-lineSpacing'));
  const [underlineLinks, setUnderlineLinks] = useState(() => readBool('a11y-underlineLinks'));

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('text-size-large', 'text-size-xl');
    if (fontSize === 'large') html.classList.add('text-size-large');
    if (fontSize === 'xl')    html.classList.add('text-size-xl');
    localStorage.setItem('a11y-fontSize', fontSize);
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion',   reduceMotion);
    localStorage.setItem('a11y-reduceMotion', String(reduceMotion));
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast',   highContrast);
    localStorage.setItem('a11y-highContrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.classList.toggle('dyslexia-font',   dyslexiaFont);
    localStorage.setItem('a11y-dyslexiaFont', String(dyslexiaFont));
  }, [dyslexiaFont]);

  useEffect(() => {
    document.documentElement.classList.toggle('line-spacing',    lineSpacing);
    localStorage.setItem('a11y-lineSpacing', String(lineSpacing));
  }, [lineSpacing]);

  useEffect(() => {
    document.documentElement.classList.toggle('underline-links', underlineLinks);
    localStorage.setItem('a11y-underlineLinks', String(underlineLinks));
  }, [underlineLinks]);

  return {
    fontSize,       setFontSize,
    reduceMotion,   setReduceMotion,
    highContrast,   setHighContrast,
    dyslexiaFont,   setDyslexiaFont,
    lineSpacing,    setLineSpacing,
    underlineLinks, setUnderlineLinks,
  };
}
