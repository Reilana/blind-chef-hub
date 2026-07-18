import React, { useState, useEffect, useRef } from 'react';
import { Recipe } from '../types';

interface Props {
  recipe: Recipe;
  onClose: () => void;
}

const CookingMode: React.FC<Props> = ({ recipe, onClose }) => {
  const [step, setStep] = useState(0);
  const wakeLockRef = useRef<any>(null);
  const total = recipe.steps.length;

  useEffect(() => {
    const acquire = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
        }
      } catch {}
    };
    acquire();
    return () => { wakeLockRef.current?.release(); };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape')                              onClose();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setStep((s) => Math.min(s + 1, total - 1));
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   setStep((s) => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, total]);

  const pct = Math.round(((step + 1) / total) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Cooking mode: ${recipe.title}`}
      className="fixed inset-0 z-50 bg-[#0d0b09] flex flex-col"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#2a2420]">
        <p className="text-[#a08070] text-sm font-bold truncate max-w-xs">{recipe.title}</p>
        <p aria-live="polite" aria-atomic="true" className="text-white font-bold text-sm shrink-0">
          Step {step + 1} of {total}
        </p>
        <button
          onClick={onClose}
          aria-label="Exit cooking mode"
          className="text-[#a08070] hover:text-white text-2xl leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 focus-visible:outline-offset-2 rounded transition-colors"
        >
          ✕
        </button>
      </header>

      {/* Progress bar */}
      <div
        role="progressbar"
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Cooking progress: step ${step + 1} of ${total}`}
        className="h-1 bg-[#2a2420]"
      >
        <div
          className="h-full bg-orange-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Step content */}
      <main className="flex-1 flex items-center justify-center px-8 py-12 overflow-y-auto">
        <div className="max-w-2xl w-full text-center">
          <p className="text-orange-400 text-lg font-bold tracking-widest uppercase mb-6">
            Step {step + 1}
          </p>
          <p className="text-white text-3xl sm:text-4xl leading-relaxed font-semibold">
            {recipe.steps[step]}
          </p>
          <p className="mt-10 text-[#4a3a2a] text-sm" aria-hidden="true">
            ← → arrow keys to navigate &nbsp;·&nbsp; Esc to exit
          </p>
        </div>
      </main>

      {/* Footer controls */}
      <footer className="flex items-center justify-between px-6 py-5 border-t border-[#2a2420] gap-4">
        <button
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          disabled={step === 0}
          aria-label="Previous step"
          className="min-h-[52px] px-6 py-3 text-base font-bold rounded-xl bg-[#2a2420] text-white disabled:opacity-25 hover:bg-[#3a3025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 focus-visible:outline-offset-2 transition-colors"
        >
          ← Prev
        </button>

        {/* Step dots — only shown when ≤ 12 steps */}
        {total <= 12 && (
          <div className="flex gap-1.5 flex-wrap justify-center" aria-hidden="true">
            {recipe.steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                tabIndex={-1}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === step ? 'bg-orange-500' : i < step ? 'bg-orange-900' : 'bg-[#3a3025]'
                }`}
              />
            ))}
          </div>
        )}

        {step < total - 1 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            aria-label="Next step"
            className="min-h-[52px] px-6 py-3 text-base font-bold rounded-xl bg-orange-600 text-white hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 focus-visible:outline-offset-2 transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={onClose}
            aria-label="Finish cooking"
            className="min-h-[52px] px-6 py-3 text-base font-bold rounded-xl bg-green-700 text-white hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-400 focus-visible:outline-offset-2 transition-colors"
          >
            Done!
          </button>
        )}
      </footer>
    </div>
  );
};

export default CookingMode;
