import { useRef } from 'react';
import { gsap, afterIntro, useMotionScope } from '../lib/gsap';

// The curved lower edge of the hero and page headers. On arrival it settles once from a slightly
// flatter shape into its own curve, then stays still. Both paths share one command structure so GSAP can interpolate them;
// the bottom corners (L1440 90 L0 90) never move, so no gap ever opens against the next section.
const A = 'M0 50 C 320 110, 720 0, 1080 40 S 1360 70, 1440 30 L1440 90 L0 90 Z';
const B = 'M0 42 C 360 96, 690 18, 1080 50 S 1380 56, 1440 40 L1440 90 L0 90 Z';

export default function Wave() {
  const ref = useRef(null);
  useMotionScope(ref, () => {
    const tween = gsap.from('path', { attr: { d: B }, duration: 1.5, ease: 'sine.inOut', paused: true });
    return afterIntro(() => tween.play());
  });
  return (
    <svg ref={ref} className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d={A} /></svg>
  );
}
