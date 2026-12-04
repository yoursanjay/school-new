'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './WhySamUniverse.module.css';
import HeroSection from './HeroSection';
import LearningSection from './LearningSection';
import PlaySection from './PlaySection';
import StrengthSection from './StrengthSection';
import CreativitySection from './CreativitySection';
import CommunitySection from './CommunitySection';
import JourneySection from './JourneySection';
import { Barlow_Condensed } from 'next/font/google';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const displayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: '900',
  variable: '--font-why-display',
  display: 'swap',
});

export default function WhySamUniverse() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    const motionQueries = gsap.matchMedia();
    motionQueries.add('(prefers-reduced-motion: no-preference)', () => {
      const heroImage = root.querySelector<HTMLElement>('[data-hero-image]');
      const heroItems = gsap.utils.toArray<HTMLElement>(
        '[data-hero-item]',
        root,
      );

      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { clipPath: 'inset(5% 4% 5% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power3.inOut',
          },
        );
      }

      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.18,
          },
        );
      }

      root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (!items.length) return;

        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 82%',
              once: true,
            },
          },
        );
      });

      root.querySelectorAll<HTMLElement>('[data-image-reveal]').forEach((image) => {
        gsap.fromTo(
          image,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.05,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: image,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      if (window.matchMedia('(min-width: 768px)').matches) {
        root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((image) => {
          gsap.to(image, {
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: image.parentElement ?? image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        });
      }
    });

    return () => motionQueries.revert();
  }, { scope: rootRef });

  return (
    <div
      id="why-sam-universe"
      className={`${styles.page} ${displayFont.variable}`}
      ref={rootRef}
    >
      <HeroSection />
      <LearningSection />
      <StrengthSection />
      <PlaySection />
      <CreativitySection />
      <CommunitySection />
      <JourneySection />
    </div>
  );
}
