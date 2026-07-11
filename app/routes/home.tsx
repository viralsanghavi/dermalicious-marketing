import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DotMotif } from "../components/DotMotif";
import { Button } from "../components/ui/button";
import { KineticHeadline } from "../components/KineticHeadline";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Home() {
  const dotRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useScrollReveal(paraRef, { delay: 0.2 });
  useScrollReveal(btnRef, { delay: 0.3 });

  useEffect(() => {
    if (!dotRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(dotRef.current, {
        y: 12,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 text-center overflow-hidden">
      <div ref={dotRef} className="absolute inset-0 z-[-10] flex items-center justify-center pointer-events-none">
        <DotMotif className="w-[120vw] max-w-[800px] h-auto opacity-5 text-taupe" />
      </div>

      <KineticHeadline className="text-6xl md:text-8xl font-bold text-ink mb-4">
        dermalicious
      </KineticHeadline>
      
      <p className="uppercase tracking-[0.3em] text-taupe-dark mb-8 text-sm md:text-base">
        Skin. Hair. Recovery.
      </p>
      
      <p ref={paraRef} className="max-w-xl mx-auto text-ink-soft mb-12 text-lg">
        Experience a personalized approach to aesthetic and wellness treatments. 
        We specialize in advanced skin therapies, hair restoration, and holistic recovery protocols designed to enhance your natural beauty and well-being.
      </p>

      <Button ref={btnRef} className="bg-taupe hover:bg-taupe-dark text-white rounded-none px-8 py-6 text-lg tracking-wider font-alegreya">
        Book a Consultation
      </Button>
    </div>
  );
}
