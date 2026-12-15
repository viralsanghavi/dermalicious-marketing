import { useLayoutEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Header from './Header';
import Footer from './Footer';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { dur, ease } from '../lib/motion';
import { useRouteMeta } from '../hooks/usePageMeta';
import { ScrollTrigger } from '../lib/gsap';

export default function Layout() {
  const { pathname, state } = useLocation();
  const outlet = useOutlet();
  const reduced = useReducedMotion();
  const mainRef = useRef(null);
  useRouteMeta();

  // Layout effect, so a shared-photo View Transition snapshots the new page already scrolled to its start.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh()); // new page, new trigger positions
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} ref={mainRef}>
        {/* A treatment card opened with a shared-photo View Transition swaps pages at once; the browser crossfades. */}
        {state?.shared ? <div key={pathname}>{outlet}</div> : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: dur.route, ease }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
        )}
      </main>
      <Footer />
    </>
  );
}
