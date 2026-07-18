interface Conversion {
  factor: number;
  metric: string;
  threshold?: number;
  largeUnit?: string;
  largeFactor?: number;
}

const CONVERSIONS: Record<string, Conversion> = {
  cup:         { factor: 240,    metric: 'ml', threshold: 1000, largeUnit: 'L',  largeFactor: 1000 },
  cups:        { factor: 240,    metric: 'ml', threshold: 1000, largeUnit: 'L',  largeFactor: 1000 },
  tablespoon:  { factor: 15,     metric: 'ml' },
  tablespoons: { factor: 15,     metric: 'ml' },
  tbsp:        { factor: 15,     metric: 'ml' },
  teaspoon:    { factor: 5,      metric: 'ml' },
  teaspoons:   { factor: 5,      metric: 'ml' },
  tsp:         { factor: 5,      metric: 'ml' },
  oz:          { factor: 28.35,  metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  ounce:       { factor: 28.35,  metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  ounces:      { factor: 28.35,  metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  lb:          { factor: 453.59, metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  lbs:         { factor: 453.59, metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  pound:       { factor: 453.59, metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
  pounds:      { factor: 453.59, metric: 'g',  threshold: 1000, largeUnit: 'kg', largeFactor: 1000 },
};

function parseFraction(s: string): number {
  const t = s.trim();
  if (/\s/.test(t)) {
    const [whole, frac] = t.split(/\s+/);
    const [n, d] = frac.split('/');
    return parseInt(whole, 10) + parseInt(n, 10) / parseInt(d, 10);
  }
  if (t.includes('/')) {
    const [n, d] = t.split('/');
    return parseInt(n, 10) / parseInt(d, 10);
  }
  return parseFloat(t);
}

function fmt(n: number): string {
  if (n >= 10) return Math.round(n).toString();
  if (n >= 1)  return (Math.round(n * 10) / 10).toString();
  return (Math.round(n * 100) / 100).toString();
}

function convertTemp(text: string): string {
  return text.replace(/(\d+(?:\.\d+)?)\s*°F/g, (_, f) => {
    const c = Math.round((parseFloat(f) - 32) * 5 / 9);
    return `${c}°C`;
  });
}

export function convertToMetric(text: string): string {
  let out = convertTemp(text);
  out = out.replace(
    /(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s+(tablespoons?|teaspoons?|tbsp|tsp|cups?|ounces?|pounds?|oz|lbs?|lb)\b/gi,
    (match, numStr, unit) => {
      const conv = CONVERSIONS[unit.toLowerCase()];
      if (!conv) return match;
      const raw = parseFraction(numStr) * conv.factor;
      if (conv.threshold && raw >= conv.threshold && conv.largeUnit && conv.largeFactor) {
        return `${fmt(raw / conv.largeFactor)} ${conv.largeUnit}`;
      }
      return `${fmt(raw)} ${conv.metric}`;
    }
  );
  return out;
}
