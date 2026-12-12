'use client';

import { useEffect, useRef, useState } from 'react';

const INTERACTIVE = 'button, a, input, select, textarea, label, [role="button"], [role="slider"], [role="switch"], [role="dialog"]';

type Burst = { id: number; x: number; y: number };

export default function ClickStars() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [showMessage, setShowMessage] = useState(false);
  const blankClicks = useRef(0);
  const nextId = useRef(0);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      const hitInteractive = target instanceof Element && target.closest(INTERACTIVE);
      if (hitInteractive) {
        blankClicks.current = 0;
      } else {
        blankClicks.current += 1;
        if (blankClicks.current > 20) {
          blankClicks.current = 0;
          setShowMessage(true);
        }
      }
      const id = nextId.current++;
      const { clientX: x, clientY: y } = event;
      setBursts(prev => [...prev, { id, x, y }]);
      window.setTimeout(() => {
        setBursts(prev => prev.filter(b => b.id !== id));
      }, 700);
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      {bursts.map(b => (
        <span
          key={b.id}
          style={{ left: b.x - 14, top: b.y - 14 }}
          className="pointer-events-none fixed z-40 animate-ping text-3xl leading-none"
          aria-hidden
        >
          ⭐
        </span>
      ))}
      {showMessage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4"
          onClick={() => setShowMessage(false)}
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mb-3 text-4xl">✨</div>
            <p className="text-lg font-semibold leading-8 text-gray-900">zmx希望你每天都能感受到幸福！</p>
            <button
              type="button"
              onClick={() => setShowMessage(false)}
              className="mt-5 min-h-11 w-full rounded-full bg-pink-500 px-5 py-3 text-sm font-semibold text-white"
            >
              知道啦
            </button>
          </div>
        </div>
      )}
    </>
  );
}
