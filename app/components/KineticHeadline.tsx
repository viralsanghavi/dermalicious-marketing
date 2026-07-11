import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { cn } from '../lib/utils';

interface KineticHeadlineProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function KineticHeadline({ children, className, ...props }: KineticHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const split = new SplitType(ref.current, { types: 'words' });
    
    // Add overflow hidden to words so they mask the characters or slide up cleanly
    split.words?.forEach(word => {
      word.style.overflow = 'hidden';
      word.style.display = 'inline-block';
    });

    const ctx = gsap.context(() => {
      gsap.from(split.words, {
        y: '60%',
        opacity: 0,
        stagger: 0.06,
        duration: 0.8,
        ease: 'power2.out',
      });
    });

    return () => {
      ctx.revert();
      split.revert();
    };
  }, []);

  return (
    <h1 className={cn("font-alegreya", className)} ref={ref} {...props}>
      {children}
    </h1>
  );
}
