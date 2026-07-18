function parseQty(str: string): number | null {
  str = str.trim();
  const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)/);
  if (mixed) return +mixed[1] + +mixed[2] / +mixed[3];
  const frac = str.match(/^(\d+)\/(\d+)/);
  if (frac) return +frac[1] / +frac[2];
  const num = str.match(/^\d+(?:\.\d+)?/);
  if (num) return +num[0];
  return null;
}

function formatQty(n: number): string {
  if (n <= 0) return '0';
  const fractions: [number, number][] = [
    [1,8],[1,4],[1,3],[3,8],[1,2],[5,8],[2,3],[3,4],[7,8],
  ];
  const whole = Math.floor(n);
  const rem = n - whole;
  if (rem < 0.04) return String(whole);
  if (rem > 0.96) return String(whole + 1);
  let best: [number, number] | null = null;
  let bestDiff = Infinity;
  for (const [num, den] of fractions) {
    const diff = Math.abs(rem - num / den);
    if (diff < bestDiff) { bestDiff = diff; best = [num, den]; }
  }
  if (best && bestDiff < 0.07) {
    return whole > 0 ? `${whole} ${best[0]}/${best[1]}` : `${best[0]}/${best[1]}`;
  }
  return n.toFixed(1).replace(/\.0$/, '');
}

export function scaleText(text: string, ratio: number): string {
  if (ratio === 1) return text;

  const range = text.match(/^(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)\s+to\s+(\d+(?:\s+\d+\/\d+)?(?:\/\d+)?)([\s,].*)/);
  if (range) {
    const a = parseQty(range[1]);
    const b = parseQty(range[2]);
    if (a !== null && b !== null)
      return `${formatQty(a * ratio)} to ${formatQty(b * ratio)}${range[3]}`;
  }

  const mixed = text.match(/^(\d+\s+\d+\/\d+)([\s,].*)/);
  if (mixed) {
    const q = parseQty(mixed[1]);
    if (q !== null) return `${formatQty(q * ratio)}${mixed[2]}`;
  }

  const frac = text.match(/^(\d+\/\d+)([\s,].*)/);
  if (frac) {
    const q = parseQty(frac[1]);
    if (q !== null) return `${formatQty(q * ratio)}${frac[2]}`;
  }

  const whole = text.match(/^(\d+)([\s,].*)/);
  if (whole) {
    const q = parseQty(whole[1]);
    if (q !== null) return `${formatQty(q * ratio)}${whole[2]}`;
  }

  return text;
}
