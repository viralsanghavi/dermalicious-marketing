import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        right: 0,
        top: 0,
        width: '2px',
        height: '100vh',
        backgroundColor: 'rgba(175, 158, 129,0.18)',
        zIndex: 100,
      }}
    >
      <div
        ref={progressRef}
        style={{
          width: '100%',
          height: '0%',
          backgroundColor: 'rgba(175, 158, 129,0.9)',
          transformOrigin: 'top',
        }}
      />
    </div>
  );
}
