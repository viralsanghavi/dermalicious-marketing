import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function VideoStory({ onReady }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [frames, setFrames] = useState([]);
  const currentFrameIndex = useRef(-1);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Setup video and canvas
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      if (videoRef.current && videoRef.current.readyState >= 2) {
        drawFrame(videoRef.current);
      }
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const video = document.createElement('video');
    videoRef.current = video;
    video.src = '/video01.mp4';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    let scrollTriggerInstance;

    video.addEventListener('loadeddata', () => {
      // Draw first frame
      drawFrame(video);
      onReady();

      if (prefersReducedMotion) return;

      // Setup ScrollTrigger for scrub
      // Ensure video is long enough, or just map scroll to video duration
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1, // Smooth scrubbing
        onUpdate: (self) => {
          if (!video.duration) return;
          const targetTime = self.progress * video.duration;

          // Request animation frame for smooth drawing
          requestAnimationFrame(() => {
            video.currentTime = targetTime;
          });
        }
      });
    });

    video.addEventListener('error', () => {
      console.warn("Video failed to load. Ensure /dermalicious-story-final.mp4 exists in public directory.");
      onReady(); // Still signal ready so the site loads
    });

    // Handle frame drawing when currentTime changes
    video.addEventListener('seeked', () => {
      drawFrame(video);
    });

    function drawFrame(vid) {
      if (!ctx || !canvas) return;
      const vw = canvas.width;
      const vh = canvas.height;
      const vidW = vid.videoWidth || vw;
      const vidH = vid.videoHeight || vh;

      // Cover logic
      const scale = Math.max(vw / vidW, vh / vidH);
      const drawW = vidW * scale;
      const drawH = vidH * scale;
      const dx = (vw - drawW) / 2;
      const dy = (vh - drawH) / 2;

      ctx.drawImage(vid, dx, dy, drawW, drawH);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      video.pause();
      video.src = '';
    };
  }, [onReady, prefersReducedMotion]);

  // Setup text overlays animations
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1 - Brand Introduction (approx 5-15% progress)
      gsap.fromTo('.overlay-1',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: '5% top',
            end: '15% top',
            scrub: true,
          }
        }
      );
      gsap.to('.overlay-1', {
        opacity: 0, y: -30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: '15% top',
          end: '20% top',
          scrub: true,
        }
      });

      // Overlay 2 (18% - 28%)
      gsap.fromTo('.overlay-2',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '18% top', end: '28% top', scrub: true }
        }
      );
      gsap.to('.overlay-2', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '28% top', end: '32% top', scrub: true } });

      // Overlay 3 (32% - 42%)
      gsap.fromTo('.overlay-3',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '32% top', end: '42% top', scrub: true }
        }
      );
      gsap.to('.overlay-3', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '42% top', end: '46% top', scrub: true } });

      // Overlay 4 (46% - 56%)
      gsap.fromTo('.overlay-4',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '46% top', end: '56% top', scrub: true }
        }
      );
      gsap.to('.overlay-4', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '56% top', end: '60% top', scrub: true } });

      // Overlay 5 (60% - 70%)
      gsap.fromTo('.overlay-5',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '60% top', end: '70% top', scrub: true }
        }
      );
      gsap.to('.overlay-5', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '70% top', end: '72% top', scrub: true } });

      // Overlay 6 (72% - 82%)
      gsap.fromTo('.overlay-6',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '72% top', end: '82% top', scrub: true }
        }
      );
      gsap.to('.overlay-6', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '82% top', end: '84% top', scrub: true } });

      // Overlay 7 (84% - 94%)
      gsap.fromTo('.overlay-7',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '84% top', end: '94% top', scrub: true }
        }
      );
      gsap.to('.overlay-7', { opacity: 0, scrollTrigger: { trigger: containerRef.current, start: '94% top', end: '98% top', scrub: true } });

      // End transition overlay
      gsap.fromTo('.end-transition',
        { opacity: 0 },
        {
          opacity: 1, duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: '90% top', end: 'bottom bottom', scrub: true }
        }
      );

    }, containerRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={containerRef} style={{ height: '800vh', position: 'relative' }}>
      <div style={{
        position: 'sticky',
        top: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--dermalicious-black)',
      }}>

        {/* Canvas for Video */}
        <canvas
          ref={canvasRef}
          style={{ width: '100vw', height: '100vh', display: 'block', objectFit: 'cover' }}
        />

        {/* Video Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0, 0, 0,0.35) 0%, rgba(0, 0, 0,0.05) 40%, rgba(0, 0, 0,0.55) 100%)',
          pointerEvents: 'none'
        }} />

        {/* Film grain (CSS trick) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          opacity: 0.03,
          pointerEvents: 'none',
          mixBlendMode: 'overlay',
        }} />

        {/* Text Overlays */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>

          {/* 1 - Brand Introduction */}
          <div className="overlay-1" style={{ position: 'absolute', top: '17%', width: '100%', textAlign: 'center', opacity: 0 }}>
            <h1 className="display-font" style={{ fontSize: 'clamp(48px, 8vw, 112px)', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--dermalicious-white)', fontWeight: 400 }}>
              DERMALICIOUS
            </h1>
            <p style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--dermalicious-beige)', marginTop: '16px' }}>
              Integrated healthcare, under one roof.
            </p>
          </div>

          {/* 2 - Family Healthcare */}
          <div className="overlay-2" style={{ position: 'absolute', bottom: '14%', left: '8%', opacity: 0 }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>
              COMPLETE FAMILY HEALTHCARE
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05 }}>
              Care designed around<br />the needs of your family.
            </h2>
          </div>

          {/* 3 - Specialist Consultation */}
          <div className="overlay-3" style={{ position: 'absolute', top: '22%', right: '8%', textAlign: 'right', opacity: 0 }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>
              SPECIALIST CONSULTATION
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05 }}>
              Specialist expertise.<br />Personalised attention.
            </h2>
          </div>

          {/* 4 - Diagnostics */}
          <div className="overlay-4" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '8%', opacity: 0 }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>
              ADVANCED DIAGNOSTICS
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05 }}>
              Clarity begins with<br />accurate diagnosis.
            </h2>
          </div>

          {/* 5 - Preventive Care */}
          <div className="overlay-5" style={{ position: 'absolute', bottom: '15%', right: '8%', textAlign: 'right', opacity: 0 }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>
              PREVENTIVE HEALTH CHECKS
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05 }}>
              Healthcare should begin<br />before illness does.
            </h2>
          </div>

          {/* 6 - Integrated Pharmacy */}
          <div className="overlay-6" style={{ position: 'absolute', bottom: '10%', width: '100%', textAlign: 'center', opacity: 0 }}>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>
              INTEGRATED PHARMACY
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05 }}>
              Consultation to care.<br />Everything in one place.
            </h2>
          </div>

          {/* 7 - Doctor Led Care */}
          <div className="overlay-7" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', width: '100%', textAlign: 'center', opacity: 0 }}>
            <h2 className="display-font" style={{ fontSize: 'clamp(30px, 4vw, 48px)', color: 'var(--dermalicious-white)', lineHeight: 1.05, marginBottom: '24px' }}>
              Led with knowledge.<br />Delivered with compassion.
            </h2>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'var(--dermalicious-beige)' }}>
              DR BINDIYA MUKHI KATARIA
            </p>
          </div>

          {/* End Transition */}
          <div className="end-transition" style={{
            position: 'absolute', inset: 0,
            background: 'rgba(175, 158, 129, 0.4)', // Muted teal overlay
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            opacity: 0, pointerEvents: 'auto'
          }}>
            <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--dermalicious-beige)', marginBottom: '24px' }}>
              WELCOME TO DERMALICIOUS
            </p>
            <h2 className="display-font" style={{ fontSize: 'clamp(42px, 6vw, 70px)', color: 'var(--dermalicious-white)', textAlign: 'center', lineHeight: 1, marginBottom: '40px' }}>
              Complete care.<br />One trusted destination.
            </h2>
            <a href="#services" className="btn-primary" style={{ padding: '14px 32px' }}>
              EXPLORE OUR SERVICES
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
