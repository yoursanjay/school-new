"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import styles from "./LeadershipPageClient.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase, ScrollTrigger, useGSAP);
}

const LEADERSHIP_PILLARS = [
  {
    number: "01",
    title: "Vision & Direction",
    description:
      "Nurturing holistic development in a safe, inspiring environment, empowering students through CBSE academic excellence and a spirit of discovery.",
    Icon: Compass,
    image: "/img/about/special-holistic.webp",
    imageAlt: "Students engaging with their teacher during a classroom lesson at SAM",
  },
  {
    number: "02",
    title: "Integrity & Values",
    description:
      "Inspired by Sri Aurobindo and The Mother's vision of integral education and empathy, cultivating confidence, compassion, and capability.",
    Icon: HeartHandshake,
    image: "/img/about/special-beyond-classroom.webp",
    imageAlt: "Students practising archery in the school grounds",
  },
  {
    number: "03",
    title: "Care, Growth & Excellence",
    description:
      "Creating a supportive environment for student growth, thoughtful mentorship, and the confidence to learn with purpose.",
    Icon: ShieldCheck,
    image: "/img/about/special-every-child.webp",
    imageAlt: "Young students learning about a bird during an outdoor activity",
  },
] as const;

const LEADERSHIP_FACTS = [
  "CBSE Affiliation: 1930282",
  "School Code: 55225",
  "Keelamathur, Madurai",
] as const;

const LEADERSHIP_HIGHLIGHTS = [
  { value: "1930282", label: "CBSE affiliation" },
  { value: "55225", label: "School code" },
  { value: "Madurai", label: "Keelamathur campus" },
] as const;

const LEADERSHIP_TICKER = [
  "Vision",
  "Guidance",
  "Excellence",
  "Integrity",
  "Inspiration",
] as const;

export default function LeadershipPageClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const highlightTrackRef = useRef<HTMLDivElement>(null);
  const [tickerPaused, setTickerPaused] = useState(false);

  const scrollHighlights = (direction: -1 | 1) => {
    const track = highlightTrackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * Math.max(track.clientWidth * 0.78, 280),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const leadershipEase = CustomEase.create(
        "leadershipEditorial",
        "0.22, 1, 0.36, 1",
      );
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const heroLines = root.querySelectorAll<HTMLElement>(
          "[data-lt-hero-line]",
        );
        const heroCopy = root.querySelector<HTMLElement>("[data-lt-hero-copy]");
        const heroCopyItems =
          heroCopy?.querySelectorAll<HTMLElement>("p, a") ?? [];
        const heroImage = root.querySelector<HTMLElement>(
          "[data-lt-hero-image]",
        );
        if (heroLines.length && heroCopyItems.length && heroImage) {
          const heroTargets = [
            ...Array.from(heroLines),
            ...Array.from(heroCopyItems),
            heroImage,
          ];

          gsap
            .timeline({
              defaults: { duration: 0.65, ease: leadershipEase },
              onComplete: () =>
                gsap.set(heroTargets, {
                  clearProps: "transform,opacity,visibility",
                }),
            })
            .fromTo(
              heroLines,
              { y: 32, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, stagger: 0.12 },
              0,
            )
            .fromTo(
              heroCopyItems,
              { y: 24, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, stagger: 0.11 },
              0.22,
            )
            .fromTo(
              heroImage,
              { scale: 0.96, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1 },
              0.1,
            );
        }

        root.querySelectorAll<HTMLElement>("[data-lt-reveal]").forEach((item) => {
          gsap.fromTo(
            item,
            { y: 32, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: leadershipEase,
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: item,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

        root
          .querySelectorAll<HTMLElement>("[data-lt-stagger]")
          .forEach((group) => {
            const cards =
              group.querySelectorAll<HTMLElement>("[data-lt-stagger-item]");
            gsap.fromTo(
              cards,
              { y: 30, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.62,
                stagger: 0.11,
                ease: leadershipEase,
                clearProps: "transform,opacity,visibility",
                scrollTrigger: {
                  trigger: group,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });

        root
          .querySelectorAll<HTMLElement>("[data-lt-image]")
          .forEach((image) => {
            gsap.fromTo(
              image,
              { scale: 0.96, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.68,
                ease: leadershipEase,
                clearProps: "transform,opacity,visibility",
                scrollTrigger: {
                  trigger: image,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

      });

      motion.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          const hero = root.querySelector<HTMLElement>("[data-lt-hero]");
          const heroImage = root.querySelector<HTMLElement>(
            "[data-lt-hero-image]",
          );
          if (!heroImage || !hero) return;

          gsap.to(heroImage, {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        },
      );

      return () => motion.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={styles.pageRoot}>
      <section
        className={styles.hero}
        data-lt-hero
        aria-labelledby="leadership-hero-heading"
      >
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowMark} aria-hidden="true" />
              Sri Aurobindo Mira Universal School
            </p>

            <h1
              id="leadership-hero-heading"
              className={styles.heroTitle}
              aria-label="Leadership that inspires excellence."
            >
              <span data-lt-hero-line>Leadership</span>
              <span data-lt-hero-line className={styles.heroTitleAccent}>
                That inspires
              </span>
              <span data-lt-hero-line className={styles.heroTitleLastLine}>
                Excellence.
              </span>
            </h1>

            <div className={styles.heroCopy} data-lt-hero-copy>
              <p>
                Meet the visionaries and educators whose dedication, guidance
                and leadership shape the SAM learning community.
              </p>
              <a className={styles.primaryButton} href="#leadership-section-1">
                <span>Meet our leadership</span>
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.heroMedia} data-lt-hero-image>
            <Image
              src="/img/about/campus-entrance.webp"
              alt="Sri Aurobindo Mira Universal School campus entrance in Madurai"
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className={styles.heroPhoto}
            />
            <div className={styles.photoCaption}>
              <span className={styles.photoCaptionRule} aria-hidden="true" />
              <span>Sri Aurobindo Mira Universal School · Madurai</span>
            </div>
          </div>
        </div>

      </section>

      <section
        className={styles.ticker}
        aria-label="SAM leadership values in motion"
      >
        <p className={styles.visuallyHidden}>
          Leadership values: {LEADERSHIP_TICKER.join(", ")}.
        </p>
        <div className={styles.tickerRail}>
          <div className={styles.tickerViewport}>
            <div
              className={styles.tickerTrack}
              data-paused={tickerPaused}
              aria-hidden="true"
            >
              {[0, 1].map((group) => (
                <div className={styles.tickerGroup} key={`ticker-${group}`}>
                  {LEADERSHIP_TICKER.map((label) => (
                    <span
                      className={styles.tickerItem}
                      key={`${group}-${label}`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className={styles.tickerPause}
            aria-label={
              tickerPaused
                ? "Resume leadership values ticker"
                : "Pause leadership values ticker"
            }
            aria-pressed={tickerPaused}
            onClick={() => setTickerPaused((paused) => !paused)}
          >
            {tickerPaused ? (
              <Play aria-hidden="true" />
            ) : (
              <Pause aria-hidden="true" />
            )}
          </button>
        </div>
      </section>

      <section
        className={styles.glanceSection}
        aria-labelledby="leadership-glance-heading"
      >
        <div className={styles.container}>
          <div className={styles.glanceIntro} data-lt-reveal>
            <div>
              <p className={styles.sectionEyebrow}>SAM · Leadership at a glance</p>
              <h2
                id="leadership-glance-heading"
                className={styles.glanceTitle}
              >
                A shared vision for every learner.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              The photographs offer a glimpse of SAM&apos;s campus, classrooms and
              learning experiences.
            </p>
          </div>
          <div className={styles.glanceGrid} data-lt-stagger>
            {LEADERSHIP_HIGHLIGHTS.map((highlight) => (
              <div
                key={highlight.label}
                className={styles.glanceMetric}
                data-lt-stagger-item
              >
                <span className={styles.metricValue}>{highlight.value}</span>
                <span className={styles.metricLabel}>{highlight.label}</span>
              </div>
            ))}
            <div className={styles.glanceNote} data-lt-stagger-item>
              <span className={styles.glanceNoteTitle}>Guided by purpose</span>
              <span className={styles.metricLabel}>
                A community shaped by shared vision and student-centred care.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="leadership-section-1"
        className={styles.profileSection}
        aria-labelledby="leadership-profile-heading"
      >
        <div className={styles.container}>
          <div className={styles.sectionIntro} data-lt-reveal>
            <div>
              <p className={styles.sectionEyebrow}>A verified leadership profile</p>
              <h2
                id="leadership-profile-heading"
                className={styles.sectionTitle}
              >
                The leadership behind a shared vision
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Guiding Sri Aurobindo Mira Universal School in nurturing holistic
              development, CBSE academic excellence, and timeless human values
              in Keelamathur, Madurai.
            </p>
          </div>

          <article className={styles.profileCard} data-lt-reveal>
            <div
              className={styles.profileIdentity}
            >
              <span className={styles.profileInitials} aria-hidden="true">
                MA
              </span>
              <span className={styles.profileIdentityRule} aria-hidden="true" />
              <span className={styles.profileIdentityLabel}>Director</span>
            </div>

            <div className={styles.profileDetails}>
              <div className={styles.profileRole}>
                <span className={styles.roleBadge}>
                  <Award aria-hidden="true" />
                  Director
                </span>
                <span className={styles.schoolName}>
                  Sri Aurobindo Mira Universal School
                </span>
              </div>

              <h3 className={styles.profileName}>Er. M.C. Abilash</h3>
              <p className={styles.profileBiography}>
                Guiding school leadership and student advancement initiatives,
                including leading{" "}
                <strong>SAM EDUTOPIA 2026</strong> in Madurai — bringing
                together more than 50 leading universities and institutions so
                Grades 11 and 12 students across Madurai and neighbouring
                regions can explore pathways in engineering, medicine, arts and
                design, business, computer science, AI, and research.
              </p>

              <ul className={styles.profileFacts}>
                {LEADERSHIP_FACTS.map((fact) => (
                  <li key={fact}>
                    <CheckCircle2 aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section
        id="leadership-explore"
        className={styles.exploreSection}
        aria-labelledby="leadership-explore-heading"
      >
        <div className={styles.container}>
          <div className={styles.exploreIntro} data-lt-reveal>
            <div>
              <p className={styles.sectionEyebrow}>A shared vision in action</p>
              <h2
                id="leadership-explore-heading"
                className={styles.sectionTitle}
              >
                A community shaped by shared vision
              </h2>
            </div>
            <p className={styles.sectionLead}>
              These verified images show the school community and learning
              environments that leadership helps shape.
            </p>
          </div>

          <div className={styles.exploreGrid} data-lt-stagger>
            <Link
              href="#leadership-section-2"
              className={`${styles.exploreCard} ${styles.exploreCardLarge}`}
              data-lt-stagger-item
            >
              <div className={styles.explorePhoto} data-lt-image>
                <Image
                  src="/img/about/letter-campus-aerial.webp"
                  alt="Aerial view of the Sri Aurobindo Mira Universal School campus"
                  fill
                  sizes="(max-width: 760px) 85vw, 55vw"
                  className={styles.exploreImage}
                />
              </div>
              <span className={styles.exploreLabel}>A campus for possibility</span>
              <span className={styles.exploreArrow} aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>

            <Link
              href="#leadership-section-3"
              className={`${styles.exploreCard} ${styles.exploreCardWide}`}
              data-lt-stagger-item
            >
              <div className={styles.explorePhoto} data-lt-image>
                <Image
                  src="/img/about/special-holistic.webp"
                  alt="Students learning together in a SAM classroom"
                  fill
                  sizes="(max-width: 760px) 85vw, 35vw"
                  className={styles.exploreImage}
                />
              </div>
              <span className={styles.exploreLabel}>Holistic development</span>
              <span className={styles.exploreArrow} aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>

            <Link
              href="#leadership-section-3"
              className={`${styles.exploreCard} ${styles.exploreCardSmall}`}
              data-lt-stagger-item
            >
              <div className={styles.explorePhoto} data-lt-image>
                <Image
                  src="/img/about/special-beyond-classroom.webp"
                  alt="Students practising archery outdoors at SAM"
                  fill
                  sizes="(max-width: 760px) 85vw, 35vw"
                  className={styles.exploreImage}
                />
              </div>
              <span className={styles.exploreLabel}>Beyond the classroom</span>
              <span className={styles.exploreArrow} aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>

            <Link
              href="#leadership-section-2"
              className={`${styles.exploreCard} ${styles.exploreCardLast}`}
              data-lt-stagger-item
            >
              <div className={styles.explorePhoto} data-lt-image>
                <Image
                  src="/img/about/special-creative-arts.webp"
                  alt="Students creating artwork together at SAM"
                  fill
                  sizes="(max-width: 760px) 90vw, 35vw"
                  className={styles.exploreImage}
                />
              </div>
              <span className={styles.exploreLabel}>Creative learning</span>
              <span className={styles.exploreArrow} aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        id="leadership-section-2"
        className={styles.educatorsSection}
        aria-labelledby="leadership-educators-heading"
      >
        <div className={`${styles.container} ${styles.educatorsGrid}`}>
          <div className={styles.educatorMosaic} data-lt-stagger>
            <div
              className={`${styles.educatorPhotoWrap} ${styles.educatorPhotoLead}`}
              data-lt-stagger-item
            >
              <Image
                src="/img/about/special-educators.webp"
                alt="Educators at Sri Aurobindo Mira Universal School"
                fill
                sizes="(max-width: 760px) 58vw, 34vw"
                className={styles.educatorPhoto}
              />
              <span className={styles.mosaicCaption}>Our educators</span>
            </div>
            <div
              className={`${styles.educatorPhotoWrap} ${styles.educatorPhotoSecond}`}
              data-lt-stagger-item
            >
              <Image
                src="/img/about/special-holistic.webp"
                alt="Students learning together at SAM"
                fill
                sizes="(max-width: 760px) 38vw, 22vw"
                className={styles.educatorPhoto}
              />
            </div>
            <div
              className={`${styles.educatorPhotoWrap} ${styles.educatorPhotoThird}`}
              data-lt-stagger-item
            >
              <Image
                src="/img/about/special-creative-arts.webp"
                alt="Students exploring creative arts at SAM"
                fill
                sizes="(max-width: 760px) 38vw, 22vw"
                className={styles.educatorPhoto}
              />
            </div>
            <div
              className={`${styles.educatorPhotoWrap} ${styles.educatorPhotoFourth}`}
              data-lt-stagger-item
            >
              <Image
                src="/img/about/special-beyond-classroom.webp"
                alt="Students taking part in an outdoor learning activity"
                fill
                sizes="(max-width: 760px) 38vw, 22vw"
                className={styles.educatorPhoto}
              />
            </div>
          </div>

          <div className={styles.educatorsCopy} data-lt-reveal>
            <p className={styles.sectionEyebrow}>
              <Users aria-hidden="true" />
              Our team · distinguished faculty
            </p>
            <h2
              id="leadership-educators-heading"
              className={styles.sectionTitle}
            >
              Our leading team.
            </h2>
            <p className={styles.bodyCopy}>
              Passionate, subject-certified educators committed to personalized
              academic growth and supportive teaching. Every mentor encourages
              curiosity, creativity, and moral groundedness across primary,
              middle, and senior grades.
            </p>

            <a className={styles.teamLink} href="#leadership-section-1">
              <span>Meet our Director</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className={styles.statementSection}
        aria-labelledby="leadership-statement-heading"
      >
        <div className={`${styles.container} ${styles.statementPanel}`} data-lt-reveal>
          <div className={styles.statementCopy}>
            <p className={styles.statementEyebrow}>Guided by purpose</p>
            <h2 id="leadership-statement-heading">
              Student-centred care.
              <span>A shared vision.</span>
            </h2>
          </div>
          <Link href="/contact-us" className={styles.statementLink}>
            <span>Enquire about admissions</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="leadership-section-3"
        className={styles.pillarsSection}
        aria-labelledby="leadership-pillars-heading"
      >
        <div className={styles.container}>
          <div className={styles.highlightsHeader} data-lt-reveal>
            <div className={styles.pillarsIntro}>
              <p className={styles.sectionEyebrow}>The principles that guide us</p>
              <h2
                id="leadership-pillars-heading"
                className={styles.sectionTitle}
              >
                Leadership highlights.
              </h2>
            </div>
            <div className={styles.highlightControls}>
              <span className={styles.highlightHint}>Scroll to explore</span>
              <button
                type="button"
                className={styles.highlightControl}
                aria-label="Scroll leadership highlights left"
                onClick={() => scrollHighlights(-1)}
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.highlightControl}
                aria-label="Scroll leadership highlights right"
                onClick={() => scrollHighlights(1)}
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={highlightTrackRef}
            className={styles.highlightTrack}
            role="region"
            aria-label="Leadership principles and school highlights"
            tabIndex={0}
            data-lt-stagger
          >
            {LEADERSHIP_PILLARS.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <article
                  key={pillar.number}
                  className={styles.highlightCard}
                  data-lt-stagger-item
                >
                  <div className={styles.highlightMedia} data-lt-image>
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(max-width: 760px) 82vw, (max-width: 1200px) 42vw, 30vw"
                      className={styles.highlightImage}
                    />
                    <span className={styles.highlightNumber}>
                      {pillar.number}
                    </span>
                    <span className={styles.highlightIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                  </div>
                  <div className={styles.highlightCopy}>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="leadership-section-4"
        className={styles.contactSection}
        aria-labelledby="leadership-contact-heading"
      >
        <div
          className={`${styles.container} ${styles.contactPanel}`}
          data-lt-reveal
        >
          <div className={styles.contactCopy}>
            <p className={styles.contactEyebrow}>
              <Sparkles aria-hidden="true" />
              Sri Aurobindo Mira Universal School
            </p>
            <h2 id="leadership-contact-heading">
              Together, we shape the future.
            </h2>
            <p>
              Discover the people and shared vision behind the SAM learning
              community.
            </p>
            <div className={styles.contactActions}>
              <Link href="/contact-us" className={styles.primaryButton}>
                <span>Enquire about admissions</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/about-us" className={styles.secondaryButton}>
                Discover SAM
              </Link>
            </div>
          </div>

          <div className={styles.contactPhotoWrap} data-lt-image>
            <Image
              src="/img/about/special-creative-arts.webp"
              alt="Students sharing creative artwork at SAM"
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
              className={styles.contactPhoto}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
