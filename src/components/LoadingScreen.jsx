import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onReady }) {
  const containerRef = useRef(null);

  // Expose a method to fade out, though in the actual implementation
  // the video loader in VideoStory might control the progress.
  // For now, we simulate a fast loading.
  
  useEffect(() => {
    // In a real app, this would be tied to actual video load progress.
    // For this build, we'll fade it out once VideoStory signals readiness.
    // But since App controls whether this is rendered, we just need a fade out animation.
    
    // Actually, App unmounts this. To animate out smoothly:
    // VideoStory will call onReady() which unmounts this.
    // To do a proper fade, we should let VideoStory animate this out, OR
    // handle it here and delay the onReady call.
    
    // For simplicity with React state, we'll just let it unmount,
    // or add a class that fades it.
    
    return () => {
      // cleanup
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--dermalicious-black)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(32px, 5vw, 48px)',
          color: 'var(--dermalicious-taupe)',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          fontWeight: 400,
        }}
      >
        DERMALICIOUS
      </h1>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          color: 'var(--dermalicious-white)',
          letterSpacing: '0.12em',
          marginTop: '12px',
          opacity: 0.8,
        }}
      >
        Integrated care. Thoughtfully delivered.
      </p>

      {/* Progress Bar Container */}
      <div
        style={{
          width: '200px',
          height: '1px',
          marginTop: '28px',
          backgroundColor: 'rgba(175, 158, 129,0.2)',
          position: 'relative',
        }}
      >
        <div
          className="loading-progress-fill"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: '0%', // This will be animated by GSAP in VideoStory
            backgroundColor: 'var(--dermalicious-taupe)',
          }}
        />
      </div>

      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '10px',
          color: 'rgba(255, 255, 255, 0.5)',
          letterSpacing: '0.14em',
          marginTop: '14px',
        }}
      >
        Preparing your healthcare experience...
      </p>
    </div>
  );
}
