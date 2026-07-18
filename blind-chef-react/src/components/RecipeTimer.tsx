import React, { useState, useEffect, useRef } from 'react';

interface Props {
  prepMins: number;
  cookMins: number;
}

function fmt(secs: number): string {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const RecipeTimer: React.FC<Props> = ({ prepMins, cookMins }) => {
  const [timeLeft, setTimeLeft]     = useState(0);
  const [totalSecs, setTotalSecs]   = useState(0);
  const [running, setRunning]       = useState(false);
  const [done, setDone]             = useState(false);
  const [customMin, setCustomMin]   = useState('');
  const intervalRef                 = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setRunning(false);
            setDone(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const start = (minutes: number) => {
    if (minutes <= 0) return;
    const secs = minutes * 60;
    setTotalSecs(secs);
    setTimeLeft(secs);
    setRunning(true);
    setDone(false);
  };

  const reset = () => {
    setRunning(false);
    setDone(false);
    setTimeLeft(totalSecs);
  };

  const presets = [
    prepMins > 0 && { label: `Prep — ${prepMins} min`, mins: prepMins },
    cookMins > 0 && { label: `Cook — ${cookMins} min`, mins: cookMins },
  ].filter(Boolean) as { label: string; mins: number }[];

  const progress = totalSecs > 0 ? ((totalSecs - timeLeft) / totalSecs) * 100 : 0;

  return (
    <section
      aria-labelledby="timer-heading"
      className="bg-white dark:bg-[#1b1714] border border-chef-border dark:border-chef-dark-border rounded-xl p-6 print:hidden"
    >
      <h2
        id="timer-heading"
        className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-4"
      >
        Cooking Timer
      </h2>

      {/* Preset buttons */}
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {presets.map(({ label, mins }) => (
            <button
              key={label}
              type="button"
              onClick={() => start(mins)}
              className="min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg border-2 border-chef-border dark:border-chef-dark-border text-chef-strong dark:text-chef-dark-strong hover:bg-chef-surface dark:hover:bg-chef-dark-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Custom timer input */}
      <div className="flex items-center gap-2 mb-5">
        <label htmlFor="custom-timer" className="text-sm font-bold text-chef-muted dark:text-chef-dark-muted whitespace-nowrap">
          Custom (min):
        </label>
        <input
          id="custom-timer"
          type="number"
          min={1}
          max={999}
          value={customMin}
          onChange={(e) => setCustomMin(e.target.value)}
          className="w-20 text-center border-2 border-chef-border dark:border-chef-dark-border rounded-lg px-2 py-1 font-bold text-chef-strong dark:text-chef-dark-strong bg-white dark:bg-[#1b1714] focus:outline-none focus:ring-4 focus:ring-[#9f2f14] dark:focus:ring-[#ffa270]"
        />
        <button
          type="button"
          onClick={() => { start(parseInt(customMin, 10) || 0); setCustomMin(''); }}
          className="min-h-[44px] px-4 py-1 font-bold text-sm rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong text-chef-strong dark:text-chef-dark-strong hover:bg-chef-strong dark:hover:bg-chef-dark-strong hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
        >
          Set
        </button>
      </div>

      {/* Timer display */}
      {totalSecs > 0 && (
        <div className="space-y-4">
          {/* Progress bar */}
          <div
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Timer progress: ${Math.round(progress)}%`}
            className="w-full h-3 bg-chef-border dark:bg-chef-dark-border rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-chef-accent dark:bg-chef-dark-accent rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Time readout */}
          <p
            aria-live="off"
            className={`text-5xl font-bold font-heading text-center tabular-nums ${
              done
                ? 'text-green-600 dark:text-green-400'
                : 'text-chef-strong dark:text-chef-dark-strong'
            }`}
          >
            {fmt(timeLeft)}
          </p>

          {/* Done announcement (screen reader) */}
          <p aria-live="assertive" className="sr-only">
            {done ? 'Timer complete!' : ''}
          </p>

          {/* Done message (visual) */}
          {done && (
            <p className="text-center font-bold text-green-600 dark:text-green-400" role="status">
              Timer complete! ✓
            </p>
          )}

          {/* Controls */}
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              disabled={done}
              aria-label={running ? 'Pause timer' : 'Resume timer'}
              className="min-h-[44px] min-w-[44px] px-5 py-2 font-bold rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong text-chef-strong dark:text-chef-dark-strong hover:bg-chef-strong dark:hover:bg-chef-dark-strong hover:text-white disabled:opacity-40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              {running ? '⏸ Pause' : '▶ Resume'}
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset timer"
              className="min-h-[44px] min-w-[44px] px-5 py-2 font-bold rounded-lg border-2 border-chef-border dark:border-chef-dark-border text-chef-muted dark:text-chef-dark-muted hover:border-chef-strong dark:hover:border-chef-dark-strong hover:text-chef-strong dark:hover:text-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              ↺ Reset
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default RecipeTimer;
