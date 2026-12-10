import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HouseProvider } from './context/HouseContext';
import { ClubDetailsSection } from './components/ClubDetailsSection';
import { CountdownSection } from './components/CountdownSection';
import { DressCodeSection } from './components/DressCodeSection';
import { FoodAndDrinksSection } from './components/FoodAndDrinksSection';
import { Footer } from './components/Footer';
import { FrostVsEmberSection } from './components/FrostVsEmberSection';
import { HeroSection } from './components/HeroSection';
import { HouseRulesSection } from './components/HouseRulesSection';
import { RsvpSection } from './components/RsvpSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SealedInvitation } from './components/SealedInvitation';
import { StickyRsvpBar } from './components/StickyRsvpBar';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);

  useEffect(() => {
    const rootEl = mainRef.current;
    if (!rootEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const revealEls = gsap.utils.toArray('[data-reveal]', rootEl);

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.96) {
          gsap.set(el, { opacity: 1, y: 0 });
          return;
        }

        gsap.set(el, { opacity: 0, y: 14 });

        ScrollTrigger.create({
          trigger: el,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'opacity,transform',
            });
          },
          onEnterBack: () => {
            gsap.set(el, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
          },
        });
      });

      const handleLayoutChange = () => {
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          revealEls.forEach((el) => {
            if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
              gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.25,
                clearProps: 'opacity,transform',
              });
            }
          });
        });
      };

      window.addEventListener('club:layout-change', handleLayoutChange);
      return () => {
        window.removeEventListener('club:layout-change', handleLayoutChange);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <HouseProvider>
      <div className="house-ambient-edge" aria-hidden="true" />
      <main ref={mainRef}>
        <HeroSection />
        <SealedInvitation />
        <CountdownSection />
        <ClubDetailsSection />
        <ScheduleSection />
        <DressCodeSection />
        <FoodAndDrinksSection />
        <FrostVsEmberSection />
        <HouseRulesSection />
        <RsvpSection />
      </main>
      <StickyRsvpBar />
      <Footer />
    </HouseProvider>
  );
}
