"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { journeyDisplay } from "./typography";
import {
  GROWING_TOGETHER_GALLERY,
  JOURNEY_MILESTONES,
  SCHOOL_ORIGIN_SPECS,
  SECTION1_ORIGIN_CONTENT,
} from "./journeyData";
import styles from "./OurJourneyClient.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const CHAPTER_NAV = [
  { id: "the-beginning", label: "Our Beginning" },
  { id: "our-milestones", label: "Milestones" },
  { id: "growing-together", label: "Growing Together" },
  { id: "the-journey-continues", label: "The Next Chapter" },
] as const;

const COMMUNITY_GALLERY = [
  ...GROWING_TOGETHER_GALLERY.filter(
    (photo) => photo.id !== "strip-curiosity" && photo.id !== "strip-exploration",
  ),
  {
    id: "student-reading",
    image: "/img/about/collage-students-reading-bw.webp",
    imageAlt: "Students reading together on campus",
    objectPosition: "center",
    index: "06",
    category: "READING & REFLECTION",
    title: "A SHARED LOVE OF LEARNING",
    caption: "Students sharing a moment of reading and discovery.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "archery-practice",
    image: "/img/about/special-beyond-classroom.webp",
    imageAlt: "Students practicing archery outdoors on campus",
    objectPosition: "34% center",
    index: "07",
    category: "CAMPUS ATHLETICS",
    title: "FOCUS THROUGH PRACTICE",
    caption: "Students developing focus through outdoor archery practice.",
    aspectClass: "aspect-[16/10]",
  },
] as const;

export default function OurJourneyClient() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = root.querySelectorAll<HTMLElement>(".js-hero-reveal");
        if (heroItems.length) {
          gsap.fromTo(
            heroItems,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            },
          );
        }

        const heroPhoto = root.querySelector<HTMLElement>(".js-hero-image");
        if (heroPhoto) {
          gsap.fromTo(
            heroPhoto,
            { autoAlpha: 0, scale: 1.06 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 1.2,
              delay: 0.08,
              ease: "power2.out",
              clearProps: "transform",
            },
          );
        }

        const heroHeadingLines = root.querySelectorAll<HTMLElement>(
          ".js-hero-heading [data-heading-line]",
        );
        if (heroHeadingLines.length) {
          gsap.fromTo(
            heroHeadingLines,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
            },
          );
        }

        root
          .querySelectorAll<HTMLElement>(
            ".js-scroll-reveal:not(.js-heading-reveal):not(.js-stagger-reveal)",
          )
          .forEach((item) => {
            gsap.fromTo(
              item,
              { autoAlpha: 0, y: 35 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: item,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

        root.querySelectorAll<HTMLElement>(".js-heading-reveal").forEach((heading) => {
          const lines = heading.querySelectorAll<HTMLElement>("[data-heading-line]");
          if (!lines.length) return;

          gsap.fromTo(
            lines,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: heading,
                start: "top 88%",
                once: true,
              },
            },
          );
        });

        const staggerGroups = [
          root.querySelectorAll<HTMLElement>(
            "#our-milestones .js-stagger-reveal",
          ),
          root.querySelectorAll<HTMLElement>(
            "#growing-together .js-stagger-reveal",
          ),
        ];
        staggerGroups.forEach((group) => {
          group.forEach((item, index) => {
            gsap.fromTo(
              item,
              { autoAlpha: 0, y: 35 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.06,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: item,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });
        });

        root.querySelectorAll<HTMLElement>(".js-photo-motion").forEach((image) => {
          gsap.fromTo(
            image,
            { autoAlpha: 0.86, scale: 0.96 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 1.05,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: image.parentElement,
                start: "top 90%",
                once: true,
              },
            },
          );
        });

        const timelineProgress = root.querySelector<HTMLElement>(
          ".js-timeline-progress",
        );
        if (timelineProgress) {
          gsap.fromTo(
            timelineProgress,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineProgress.parentElement ?? timelineProgress,
                start: "top 74%",
                end: "bottom 74%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });

      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 761px)",
        () => {
          const heroImage = root.querySelector<HTMLElement>(".js-hero-parallax");
          if (heroImage) {
            gsap.to(heroImage, {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: "#journey-hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            });
          }
        },
      );

      const refreshFrame = window.requestAnimationFrame(() =>
        ScrollTrigger.refresh(),
      );
      const refreshOnLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", refreshOnLoad);

      return () => {
        window.cancelAnimationFrame(refreshFrame);
        window.removeEventListener("load", refreshOnLoad);
        media.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className={`${styles.journeyPageRoot} ${journeyDisplay.variable}`}
    >
      <nav className={styles.chapterNav} aria-label="Our Journey sections">
        <div className={styles.chapterNavInner}>
          <a className={styles.chapterBrand} href="#journey-hero">
            <span className={styles.chapterBrandMark} aria-hidden="true" />
            <span>OUR JOURNEY</span>
            <span className={styles.chapterBrandDivider} aria-hidden="true">
              /
            </span>
            <span>SRI AUROBINDO MIRA UNIVERSAL SCHOOL</span>
          </a>
          <ol className={styles.chapterLinks}>
            {CHAPTER_NAV.map((chapter, index) => (
              <li key={chapter.id}>
                <a href={`#${chapter.id}`}>
                  <span className={styles.chapterNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{chapter.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <section
        id="journey-hero"
        className={styles.journeyHero}
        aria-labelledby="journey-hero-heading"
      >
        <div className={`${styles.heroMedia} js-hero-parallax`}>
          <Image
            src="/img/about/campus-entrance.webp"
            alt="Sri Aurobindo Mira Universal School campus entrance in Madurai"
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className={`${styles.heroPhoto} js-hero-image`}
          />
        </div>
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={`${styles.eyebrowLight} js-hero-reveal`}>
              SRI AUROBINDO MIRA UNIVERSAL SCHOOL
              <span aria-hidden="true"> · </span>
              MADURAI
            </p>
            <h1
              id="journey-hero-heading"
              className={`${styles.heroHeading} ${styles.fontDisplay} js-hero-heading`}
            >
              <span data-heading-line>Every great journey</span>
              <span data-heading-line>has a beginning.</span>
            </h1>
            <p className={`${styles.heroIntro} js-hero-reveal`}>
              {SECTION1_ORIGIN_CONTENT.subheading}
            </p>
            <a className={`${styles.heroLink} js-hero-reveal`} href="#the-beginning">
              <span>Discover our story</span>
              <ArrowDown aria-hidden="true" />
            </a>
          </div>

          <div className={`${styles.heroMeta} js-hero-reveal`}>
            <span className={styles.heroMetaLabel}>A school shaped by</span>
            <span className={styles.heroMetaValue}>curiosity, character</span>
            <span className={styles.heroMetaValue}>and a spirit of discovery.</span>
            <span className={styles.heroMetaRule} aria-hidden="true" />
            <span className={styles.heroMetaFoot}>
              FOUNDED 2001 <span aria-hidden="true">·</span> KEELAMATHUR
            </span>
          </div>
        </div>

        <div className={styles.heroIndex} aria-hidden="true">
          <span>01</span>
          <span className={styles.heroIndexLine} />
          <span>OUR STORY</span>
        </div>
      </section>

      <section className={styles.factsBand} aria-label="School overview">
        <div className={styles.factsInner}>
          {SECTION1_ORIGIN_CONTENT.stats.map((stat, index) => (
            <div className={styles.fact} key={stat.label}>
              <span className={styles.factIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className={`${styles.factValue} ${styles.fontDisplay}`}>
                  {stat.number}
                </p>
                <p className={styles.factLabel}>{stat.label}</p>
                <p className={styles.factNote}>{stat.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="the-beginning"
        className={styles.beginningSection}
        aria-labelledby="beginning-heading"
      >
        <div className={styles.sectionContainer}>
          <div className={styles.beginningLayout}>
            <figure className={`${styles.beginningPhoto} js-scroll-reveal`}>
              <div className={styles.beginningImageFrame}>
                <Image
                  src="/img/about/collage-classroom-hands-bw.webp"
                  alt="Primary students raising their hands during an interactive classroom lesson"
                  fill
                  sizes="(max-width: 760px) 100vw, 46vw"
                  className={`${styles.sectionPhoto} js-photo-motion`}
                />
              </div>
              <figcaption className={styles.imageCaption}>
                <span>LEARNING WITH CURIOSITY</span>
                <span>MADURAI</span>
              </figcaption>
            </figure>

            <div className={styles.beginningCopy}>
              <p className={`${styles.eyebrow} js-scroll-reveal`}>
                THE BEGINNING <span aria-hidden="true">/</span> SINCE 2001
              </p>
              <h2
                id="beginning-heading"
                className={`${styles.sectionHeading} ${styles.fontDisplay} js-scroll-reveal js-heading-reveal`}
              >
                <span data-heading-line>Rooted in Madurai.</span>
                <span data-heading-line>Open to possibility.</span>
              </h2>
              <p className={`${styles.bodyCopy} js-scroll-reveal`}>
                {SECTION1_ORIGIN_CONTENT.narrative}
              </p>

              <div className={`${styles.visionCard} js-scroll-reveal`}>
                <span className={styles.visionMark} aria-hidden="true">
                  “
                </span>
                <div>
                  <p className={styles.visionTitle}>
                    {SECTION1_ORIGIN_CONTENT.philosophyTitle}
                  </p>
                  <p className={styles.visionCopy}>
                    {SECTION1_ORIGIN_CONTENT.philosophyCopy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.originFacts} js-scroll-reveal`}>
            <div className={styles.originFactsHeader}>
              <p className={styles.eyebrow}>SCHOOL AT A GLANCE</p>
              <span>01 — 06</span>
            </div>
            <dl className={styles.originFactsGrid}>
              {SCHOOL_ORIGIN_SPECS.map((spec) => (
                <div className={styles.originFact} key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        id="our-milestones"
        className={styles.timelineSection}
        aria-labelledby="milestones-heading"
      >
        <div className={styles.sectionContainer}>
          <header className={styles.sectionHeader}>
            <p className={`${styles.eyebrowLight} js-scroll-reveal`}>
              CHAPTER 02 <span aria-hidden="true">/</span> SCHOOL MILESTONES
            </p>
            <h2
              id="milestones-heading"
              className={`${styles.sectionHeadingLight} ${styles.fontDisplay} js-scroll-reveal js-heading-reveal`}
            >
              <span data-heading-line>Moments that</span>
              <span data-heading-line>shaped our story.</span>
            </h2>
            <p className={`${styles.timelineIntro} js-scroll-reveal`}>
              Tracing key chapters from our 2001 beginnings through campus
              traditions, evolving classroom pedagogy, SAM EDUTOPIA 2026, and
              athletic distinction at the Universal Sportsplex.
            </p>
          </header>

          <div className={styles.timelineTrack}>
            <span
              className={`${styles.timelineProgress} js-timeline-progress`}
              aria-hidden="true"
            />
            {JOURNEY_MILESTONES.map((item) => (
              <article
                className={`${styles.milestoneRow} js-stagger-reveal`}
                id={item.id}
                data-side={item.side}
                key={item.id}
              >
                <a
                  className={styles.milestoneYear}
                  href={`#${item.id}-story`}
                  aria-label={`${item.dateLabel}: ${item.category}`}
                >
                  <span>{item.yearTop}</span>
                  <span>{item.yearBottom}</span>
                </a>

                <figure className={styles.milestoneMedia}>
                  <div className={styles.milestoneImageFrame}>
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 760px) 88vw, (max-width: 1100px) 74vw, 42vw"
                      className={`${styles.sectionPhoto} js-photo-motion`}
                      style={{
                        objectPosition:
                          item.id === "milestone-2024-unity"
                            ? "center 42%"
                            : "center",
                      }}
                    />
                  </div>
                  <figcaption className={styles.imageCaption}>
                    <span>{item.caption}</span>
                    <span>{item.dateLabel}</span>
                  </figcaption>
                </figure>

                <div className={styles.milestoneCard} id={`${item.id}-story`}>
                  <p className={styles.milestoneCategory}>{item.category}</p>
                  <h3 className={`${styles.milestoneTitle} ${styles.fontDisplay}`}>
                    {item.titlePrefix}
                    <span>{item.titleHighlight}</span>
                  </h3>
                  <p className={styles.milestoneSummary}>{item.summary}</p>
                  <ul className={styles.milestoneDetails}>
                    {item.details.map((detail) => (
                      <li key={detail}>
                        <span aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="growing-together"
        className={styles.communitySection}
        aria-labelledby="community-heading"
      >
        <div className={styles.sectionContainer}>
          <header className={styles.communityHeader}>
            <div>
              <p className={`${styles.eyebrow} js-scroll-reveal`}>
                CHAPTER 03 <span aria-hidden="true">/</span> STUDENTS, EDUCATORS
                &amp; CAMPUS COMMUNITY
              </p>
              <h2
                id="community-heading"
                className={`${styles.sectionHeading} ${styles.fontDisplay} js-scroll-reveal js-heading-reveal`}
              >
                <span data-heading-line>Growing together.</span>
                <span data-heading-line>A journey built by many.</span>
              </h2>
            </div>
            <p className={`${styles.bodyCopy} js-scroll-reveal`}>
              Guided by dedicated faculty across classrooms, fine arts, reading
              circles, and sports grounds—every learner grows in companionship
              and care.
            </p>
          </header>

          <div className={styles.galleryGrid}>
            {COMMUNITY_GALLERY.map((photo, index) => (
              <figure
                className={`${styles.galleryCard} js-stagger-reveal`}
                data-gallery-index={index + 1}
                key={photo.id}
              >
                <div className={styles.galleryImageFrame}>
                  <Image
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
                    className={`${styles.sectionPhoto} js-photo-motion`}
                    style={{ objectPosition: photo.objectPosition ?? "center" }}
                  />
                </div>
                <figcaption className={styles.galleryCaption}>
                  <p className={styles.galleryMeta}>
                    <span>{photo.index}</span>
                    <span>{photo.category}</span>
                  </p>
                  <h3 className={`${styles.galleryTitle} ${styles.fontDisplay}`}>
                    {photo.title}
                  </h3>
                  <p className={styles.galleryDescription}>{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="the-journey-continues"
        className={styles.closingSection}
        aria-labelledby="closing-heading"
      >
        <div className={styles.closingMedia}>
          <Image
            src="/img/about/special-every-child.webp"
            alt="Young students sharing an outdoor learning moment with a parrot"
            fill
            sizes="100vw"
            className={`${styles.closingPhoto} js-photo-motion`}
          />
        </div>
        <div className={styles.closingOverlay} aria-hidden="true" />
        <div className={styles.closingInner}>
          <p className={`${styles.eyebrowLight} js-scroll-reveal`}>
            CHAPTER 04 <span aria-hidden="true">/</span> THE JOURNEY CONTINUES
          </p>
          <div className={styles.closingContent}>
            <div>
              <h2
                id="closing-heading"
                className={`${styles.closingHeading} ${styles.fontDisplay} js-scroll-reveal js-heading-reveal`}
              >
                <span data-heading-line>The best is</span>
                <span data-heading-line>yet to come.</span>
              </h2>
              <p className={`${styles.closingCopy} js-scroll-reveal`}>
                Rooted in Madurai and guided by integral education, Sri
                Aurobindo Mira Universal School continues preparing confident,
                compassionate, and capable learners for what lies ahead.
              </p>
            </div>
            <div className={`${styles.closingActions} js-scroll-reveal`}>
              <Link className={styles.admissionsLink} href="/garden#admissions">
                <span>Explore admissions</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link className={styles.schoolLink} href="/about-us">
                <span>Explore our school</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={styles.closingFooter}>
            <span>SRI AUROBINDO MIRA UNIVERSAL SCHOOL</span>
            <span>KEELAMATHUR · MADURAI · SINCE 2001</span>
          </div>
        </div>
      </section>
    </div>
  );
}
