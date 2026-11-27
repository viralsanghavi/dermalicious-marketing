import { useState, useEffect } from 'react';

// True when the visitor prefers reduced motion, or has switched motion off with the footer button.
// The button sets html[data-motion="paused"] and fires "motionchange" so React effects stop too.
const query = '(prefers-reduced-motion: reduce)';
const paused = () => document.documentElement.dataset.motion === 'paused';

export function useReducedMotion() {
  const [value, setValue] = useState(() => window.matchMedia(query).matches || paused());

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setValue(mq.matches || paused());
    mq.addEventListener('change', update);
    window.addEventListener('motionchange', update);
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('motionchange', update);
    };
  }, []);

  return value;
}

export function toggleMotion() {
  const root = document.documentElement;
  if (paused()) delete root.dataset.motion;
  else root.dataset.motion = 'paused';
  window.dispatchEvent(new Event('motionchange'));
}
