import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('.treatment-card', { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.treatment-card', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="font-alegreya text-5xl font-bold mb-4 text-center">Our Services</h1>
      <p className="text-center text-ink-soft mb-12 max-w-2xl mx-auto">
        Tailored treatments blending science and nature for optimal results.
      </p>
      
      <div ref={gridRef} className="treatment-grid grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="treatment-card border-none bg-white rounded-none shadow-sm opacity-0 translate-y-6">
          <CardHeader>
            <CardTitle className="font-alegreya text-2xl text-taupe-dark">Skin</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-ink-soft text-base">
              Rejuvenating facials, chemical peels, and advanced micro-needling treatments to restore a youthful glow and address specific skin concerns.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="treatment-card border-none bg-white rounded-none shadow-sm opacity-0 translate-y-6">
          <CardHeader>
            <CardTitle className="font-alegreya text-2xl text-taupe-dark">Hair</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-ink-soft text-base">
              Comprehensive hair restoration protocols including PRP therapy and targeted scalp treatments to stimulate growth and improve hair density.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="treatment-card border-none bg-white rounded-none shadow-sm opacity-0 translate-y-6">
          <CardHeader>
            <CardTitle className="font-alegreya text-2xl text-taupe-dark">Recovery</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-ink-soft text-base">
              Post-treatment healing regimens and holistic wellness therapies designed to accelerate recovery and enhance overall well-being.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
