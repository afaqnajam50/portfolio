import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
  onUnlockAudio?: () => void;
}

export function LoadingScreen({ onComplete, onUnlockAudio }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let raf = 0;

    const step = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        setExiting(true);
        window.setTimeout(onComplete, 260);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      data-testid="loading-screen"
      role="dialog"
      aria-label="Loading Build with M.A.N portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-[#0F172A] transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-sm px-6 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#0055FF]/20 bg-[#FACC15] shadow-sm">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">M</span>
        </div>

        <p className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
          Build with <span className="text-[#0055FF]">M.A.N</span>
        </p>
        <p className="mt-1.5 text-sm text-slate-600">
          Initializing interactive 3D studio environment
        </p>

        <div className="mt-7 h-2 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0055FF] to-[#FACC15] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
          <span className="font-mono font-semibold text-[#0F172A] tabular-nums">{progress}%</span>
          <div className="flex items-center gap-3">
            {onUnlockAudio && (
              <button
                type="button"
                data-sound-toggle="true"
                onClick={() => {
                  onUnlockAudio();
                  setExiting(true);
                  window.setTimeout(onComplete, 160);
                }}
                className="font-semibold text-white bg-[#0055FF] hover:bg-[#0044CC] rounded-lg px-3 py-1.5 transition-colors cursor-pointer"
              >
                Enter with sound
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setExiting(true);
                window.setTimeout(onComplete, 160);
              }}
              className="font-semibold text-[#0F172A] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg px-2.5 py-1.5 transition-colors cursor-pointer"
            >
              Skip intro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
