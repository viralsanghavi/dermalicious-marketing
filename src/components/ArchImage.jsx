import { useRef } from 'react';
import { gsap, EASE, useMotionScope } from '../lib/gsap';

// Arched photo frame. The photo drifts slowly on its own (CSS loop in styles.css).
// GSAP never moves the img itself (its CSS drift owns it): .arch__move takes the scroll parallax and
// .arch__zoom the reveal's settle, one owner per element so reverting either leaves nothing behind.
// reveal: the frame opens upward from its lower edge the first time it scrolls into view, the photo settling inside.
// parallax: on desktop, the photo shifts a few percent against the scroll inside its frame.
// vtName: a view-transition-name, for the treatment card → treatment page shared photo.
export default function ArchImage({ photo, ratio = '3 / 4', className = '', priority = false, reveal = false, parallax = false, vtName }) {
  const ref = useRef(null);
  useMotionScope(ref, ({ desktop }) => {
    if (reveal) {
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
        .fromTo(ref.current, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: EASE, clearProps: 'clipPath' })
        .from('.arch__zoom', { scale: 1.14, duration: 1.9, ease: EASE }, 0);
    }
    if (parallax && desktop) {
      gsap.fromTo('.arch__move', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    }
  }, { responsive: true, enabled: reveal || parallax });

  return (
    <div ref={ref} className={`arch ${className}`} style={{ aspectRatio: ratio, viewTransitionName: vtName }} data-parallax={parallax || undefined}>
      <div className="arch__move">
        <div className="arch__zoom">
          <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.pos }} loading={priority ? 'eager' : 'lazy'} decoding="async" />
        </div>
      </div>
    </div>
  );
}
