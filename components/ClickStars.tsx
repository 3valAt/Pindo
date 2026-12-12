'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

const INTERACTIVE = 'button, a, input, select, textarea, label, [role="button"], [role="slider"], [role="switch"], [role="dialog"]';

type Meteor = {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  hue: number;
};

export default function ClickStars() {
  const [meteors, setMeteors] = useState<Meteor[]>([]);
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
      const meteor: Meteor = {
        id,
        x: event.clientX,
        y: event.clientY,
        angle: Math.random() * 360,
        distance: 46 + Math.random() * 40,
        size: 5 + Math.random() * 3,
        hue: [45, 40, 50, 205, 280][Math.floor(Math.random() * 5)],
      };
      setMeteors(prev => [...prev, meteor]);
      window.setTimeout(() => {
        setMeteors(prev => prev.filter(m => m.id !== id));
      }, 950);
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      {meteors.map(m => {
        const rad = (m.angle * Math.PI) / 180;
        const style = {
          left: `${m.x - m.size / 2}px`,
          top: `${m.y - m.size / 2}px`,
          width: `${m.size}px`,
          height: `${m.size}px`,
          '--dx': `${Math.cos(rad) * m.distance}px`,
          '--dy': `${Math.sin(rad) * m.distance}px`,
          '--a': `${m.angle}deg`,
          '--h': String(m.hue),
        } as unknown as CSSProperties;
        return (
          <span key={m.id} className="click-meteor" style={style} aria-hidden>
            <span className="click-meteor-tail" />
            <span className="click-meteor-core" />
          </span>
        );
      })}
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
