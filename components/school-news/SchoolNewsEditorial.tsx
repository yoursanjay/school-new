"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Quote,
  Trophy,
  Users,
  X,
} from "lucide-react";
import styles from "./SchoolNewsEditorial.module.css";
import { CAMPUS_MOMENTS_COLLAGE, SCHOOL_NEWS_ARTICLES } from "./schoolNewsData";
import type { NewsArticle } from "./schoolNewsData";

const featuredStory = SCHOOL_NEWS_ARTICLES.find(
  (article) => article.id === "sam-edutopia-2026",
)!;

const highlights = [
  { title: "Academic Achievements", Icon: Trophy },
  { title: "Events & Celebrations", Icon: CalendarDays },
  { title: "Activities & Workshops", Icon: Users },
  { title: "Announcements", Icon: Megaphone },
];

const achievements = [
  {
    title: "Academic Excellence",
    description: "Strong foundations, curiosity and a love of learning.",
    Icon: GraduationCap,
  },
  {
    title: "Holistic Development",
    description: "Room to grow through learning, creativity and community.",
    Icon: Users,
  },
  {
    title: "Sports & Arts",
    description: "Explore movement, creative practice and self-expression.",
    Icon: Trophy,
  },
  {
    title: "Vibrant Community",
    description: "Shared campus moments bring students together.",
    Icon: HeartHandshake,
  },
];

const activities = [
  {
    title: "Creative Activities",
    description: "Explore your creativity",
    image: "/img/about/special-every-child.webp",
    alt: "SAM students exploring an outdoor learning activity",
    href: "/life-of-sam",
  },
  {
    title: "Arts & Crafts",
    description: "Create and imagine",
    image: "/img/about/letter-art-studio.webp",
    alt: "SAM students creating artwork in the school art studio",
    href: "/life-of-sam",
  },
  {
    title: "Sports & Play",
    description: "Stay active and play together",
    image: "/img/s1.jpg",
    alt: "SAM students participating in an outdoor sports activity",
    href: "/sports",
  },
];

const classes = [
  {
    title: "Primary Classes",
    description: "Strong foundations for a brighter future",
    image: "/img/about/letter-reading.webp",
    alt: "Students learning together in a classroom library",
  },
  {
    title: "Middle School",
    description: "Explore, learn and grow",
    image: "/img/about/letter-tech-lab.webp",
    alt: "SAM students exploring a classroom technology activity",
  },
  {
    title: "Senior Secondary",
    description: "Prepare for the path ahead",
    image: "/img/about/special-holistic.webp",
    alt: "Students participating in a classroom discussion",
  },
];

const gallery = [
  ...CAMPUS_MOMENTS_COLLAGE.map(({ src, alt }) => ({ src, alt })),
  { src: "/img/about/letter-art-studio.webp", alt: "Students creating art together at school" },
  { src: "/img/about/letter-tech-lab.webp", alt: "Students learning with technology in a classroom" },
  { src: "/img/about/letter-reading.webp", alt: "Students sharing a book at school" },
  { src: "/img/s5.jpg", alt: "Students sharing a moment on campus" },
];

function Wave({ position }: { position: "top" | "bottom" }) {
  return (
    <svg
      className={`${styles.wave} ${position === "top" ? styles.waveTop : styles.waveBottom}`}
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {position === "top" ? (
        <path d="M0 0H1440V29C1270 47 1164 13 1004 19C820 25 720 62 532 45C336 28 223 13 0 44Z" />
      ) : (
        <path d="M0 36C176 13 275 54 467 51C656 48 744 10 918 22C1114 36 1238 61 1440 26V72H0Z" />
      )}
    </svg>
  );
}

function SectionHeading({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <header className={`${styles.sectionHeading} ${light ? styles.lightHeading : ""}`} data-reveal>
      <span aria-hidden="true">✳</span>
      <h2>{title}</h2>
      <span aria-hidden="true">✳</span>
    </header>
  );
}

export default function SchoolNewsEditorial() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const galleryCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const [selectedStory, setSelectedStory] = useState<NewsArticle | null>(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  const isGalleryOpen = selectedGalleryIndex !== null;
  const selectedGalleryPhoto =
    selectedGalleryIndex === null ? null : gallery[selectedGalleryIndex];

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(page.querySelectorAll<HTMLElement>("[data-reveal]"));
    page.classList.add(styles.revealReady);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      page.classList.remove(styles.revealReady);
    };
  }, []);

  useEffect(() => {
    if (!selectedStory) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedStory(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [selectedStory]);

  useEffect(() => {
    if (!isGalleryOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedGalleryIndex(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedGalleryIndex((index) =>
          index === null ? null : (index - 1 + gallery.length) % gallery.length,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedGalleryIndex((index) =>
          index === null ? null : (index + 1) % gallery.length,
        );
      } else if (event.key === "Tab") {
        const buttons =
          galleryCloseButtonRef.current?.parentElement?.querySelectorAll<HTMLButtonElement>(
            "button:not(:disabled)",
          );
        if (!buttons?.length) return;
        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    galleryCloseButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [isGalleryOpen]);

  const openStory = () => setSelectedStory(featuredStory);

  return (
    <div ref={pageRef} className={styles.page}>
      <section id="school-news-hero" className={styles.hero}>
        <span className={`${styles.heroOrb} ${styles.heroOrbOne}`} aria-hidden="true" />
        <span className={`${styles.heroOrb} ${styles.heroOrbTwo}`} aria-hidden="true" />
        <div className={`${styles.shell} ${styles.heroInner}`}>
          <div className={styles.heroCopy} data-reveal>
            <p className={styles.schoolName}>Sri Aurobindo Mira Universal School</p>
            <h1>Committed to Excellence in <span>Education.</span></h1>
            <p className={styles.heroDescription}>
              At Sri Aurobindo Mira Universal School, we nurture curiosity,
              creativity and confidence through meaningful learning experiences.
            </p>
            <Link className={styles.primaryLink} href="/about-us">
              Explore Our School <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.heroVisual} data-reveal>
            <span className={styles.heroHalo} aria-hidden="true" />
            <span className={styles.heroHaloBack} aria-hidden="true" />
            <span className={styles.heroSpark} aria-hidden="true">✳</span>
            <Image
              src="/img/about/student-book-hero.png"
              alt="SAM student smiling during a creative classroom activity"
              fill
              priority
              sizes="(max-width: 700px) 90vw, 48vw"
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      <section id="school-highlights" className={styles.highlightsSection}>
        <div className={`${styles.shell} ${styles.highlightsGrid}`}>
          <div className={styles.newsCollage} role="group" aria-label="Photographs from SAM campus life" data-reveal>
            {CAMPUS_MOMENTS_COLLAGE.slice(0, 5).map((photo) => (
              <div className={styles.collagePhoto} key={photo.id}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 42vw, 20vw" />
              </div>
            ))}
            <span className={styles.collageSpark} aria-hidden="true">✳</span>
          </div>
          <div className={styles.highlightsCopy} data-reveal>
            <span className={styles.eyebrow}>School News</span>
            <h2>School News &amp; Highlights</h2>
            <p>Stay updated with the latest happenings, achievements and events at SAM.</p>
            <ul className={styles.highlightList}>
              {highlights.map(({ title, Icon }) => (
                <li key={title}><Icon aria-hidden="true" /><span>{title}</span></li>
              ))}
            </ul>
            <button type="button" className={styles.primaryLink} onClick={openStory}>
              Read More <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section id="school-achievements" className={`${styles.colorBand} ${styles.achievements}`}>
        <Wave position="top" />
        <div className={styles.shell}>
          <div className={styles.achievementGrid}>
            {achievements.map(({ title, description, Icon }) => (
              <article className={styles.achievementCard} key={title} data-reveal>
                <Icon aria-hidden="true" />
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        <Wave position="bottom" />
      </section>

      <section id="kids-fun-centre" className={styles.whiteSection}>
        <div className={styles.shell}>
          <SectionHeading title="Kids’ Fun Centre" />
          <div className={styles.cardGrid}>
            {activities.map((activity) => (
              <article className={styles.activityCard} key={activity.title} data-reveal>
                <Link className={styles.cardImage} href={activity.href} aria-label={`${activity.title} at SAM`}>
                  <Image src={activity.image} alt={activity.alt} fill sizes="(max-width: 700px) 90vw, 32vw" />
                </Link>
                <div className={styles.cardBody}>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                  <Link href={activity.href} className={styles.textLink}>Learn More <ArrowRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-news" className={styles.featuredSection}>
        <div className={`${styles.shell} ${styles.featuredGrid}`}>
          <div className={styles.featuredImage} data-reveal>
            <Image src={featuredStory.image} alt={featuredStory.imageAlt} fill sizes="(max-width: 700px) 92vw, 48vw" />
          </div>
          <article className={styles.featuredCopy} data-reveal>
            <span className={styles.latestBadge}>Latest News</span>
            <h2>{featuredStory.headline}</h2>
            <p>{featuredStory.summary}</p>
            <p className={styles.dateLine}><CalendarDays aria-hidden="true" />{featuredStory.dateLabel}</p>
            <button type="button" className={styles.inlineLink} onClick={openStory}>
              Read More <ArrowRight aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      <section id="our-classes" className={`${styles.colorBand} ${styles.classesSection}`}>
        <Wave position="top" />
        <div className={styles.shell}>
          <SectionHeading title="Our Classes" light />
          <div className={styles.cardGrid}>
            {classes.map((classItem) => (
              <article className={styles.classCard} key={classItem.title} data-reveal>
                <Link href="/about-us" className={styles.cardImage} aria-label={`Learn about ${classItem.title}`}>
                  <Image src={classItem.image} alt={classItem.alt} fill sizes="(max-width: 700px) 90vw, 32vw" />
                </Link>
                <div className={styles.cardBody}>
                  <h3>{classItem.title}</h3>
                  <p>{classItem.description}</p>
                  <Link href="/about-us" className={styles.textLink}>Read More <ArrowRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Wave position="bottom" />
      </section>

      <section id="our-teachers" className={styles.whiteSection}>
        <div className={styles.shell}>
          <SectionHeading title="Our Teachers" />
          <div className={styles.teacherGrid}>
            {["18%", "50%", "82%"].map((position, index) => (
              <article className={styles.teacherCard} key={position} data-reveal>
                <div className={styles.teacherPhoto}>
                  <Image
                    src="/img/about/special-educators.webp"
                    alt={`SAM faculty group photograph, crop ${index + 1}`}
                    fill
                    sizes="104px"
                    style={{ objectPosition: `${position} center` }}
                  />
                </div>
                <h3>Faculty profile</h3>
                <p>Individual name and role awaiting verification</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="student-testimonials" className={`${styles.colorBand} ${styles.testimonialsSection}`}>
        <Wave position="top" />
        <div className={styles.shell}>
          <SectionHeading title="What Students Are Saying" light />
          <div className={styles.testimonialGrid}>
            {["Student voice", "Student perspective"].map((label) => (
              <article className={styles.testimonialCard} key={label} data-reveal>
                <Quote aria-hidden="true" />
                <div>
                  <p>A verified student quotation will be added when approved school content is available.</p>
                  <span>{label} · Attribution pending</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Wave position="bottom" />
      </section>

      <section id="our-gallery" className={styles.whiteSection}>
        <div className={styles.shell}>
          <SectionHeading title="Our Gallery" />
          <div className={styles.galleryGrid}>
            {gallery.map((photo, index) => (
              <button
                type="button"
                className={styles.galleryPhoto}
                key={`${photo.src}-${index}`}
                data-reveal
                aria-label={`Open image ${index + 1}: ${photo.alt}`}
                onClick={() => setSelectedGalleryIndex(index)}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 44vw, (max-width: 1024px) 22vw, 18vw" />
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className={styles.galleryAction} data-reveal>
            <Link href="/garden#gallery" className={styles.primaryLink}>View More <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {selectedGalleryPhoto && selectedGalleryIndex !== null && (
        <div
          className={styles.galleryLightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="School photo gallery"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedGalleryIndex(null);
          }}
        >
          <button
            ref={galleryCloseButtonRef}
            type="button"
            className={styles.galleryLightboxClose}
            aria-label="Close image viewer"
            onClick={() => setSelectedGalleryIndex(null)}
          >
            <X aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.galleryLightboxArrow} ${styles.galleryLightboxPrevious}`}
            aria-label="Previous image"
            onClick={() =>
              setSelectedGalleryIndex((index) =>
                index === null ? null : (index - 1 + gallery.length) % gallery.length,
              )
            }
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <figure className={styles.galleryLightboxPanel}>
            <div className={styles.galleryLightboxImage}>
              <Image
                src={selectedGalleryPhoto.src}
                alt={selectedGalleryPhoto.alt}
                fill
                sizes="(max-width: 700px) 94vw, 1100px"
                loading="eager"
              />
            </div>
            <figcaption className={styles.galleryLightboxCaption} aria-live="polite">
              <span>{selectedGalleryPhoto.alt}</span>
              <span className={styles.galleryLightboxCount}>
                {selectedGalleryIndex + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className={`${styles.galleryLightboxArrow} ${styles.galleryLightboxNext}`}
            aria-label="Next image"
            onClick={() =>
              setSelectedGalleryIndex((index) =>
                index === null ? null : (index + 1) % gallery.length,
              )
            }
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}

      {selectedStory && (
        <div
          className={styles.dialogBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedStory(null);
          }}
        >
          <article className={styles.storyDialog} role="dialog" aria-modal="true" aria-labelledby="story-title">
            <button ref={closeButtonRef} type="button" className={styles.dialogClose} aria-label="Close story" onClick={() => setSelectedStory(null)}>
              <X aria-hidden="true" />
            </button>
            <span className={styles.eyebrow}>{selectedStory.category}</span>
            <h2 id="story-title">{selectedStory.headline}</h2>
            <p className={styles.dialogSubhead}>{selectedStory.subhead}</p>
            <div className={styles.dialogImage}>
              <Image src={selectedStory.image} alt={selectedStory.imageAlt} fill sizes="(max-width: 700px) 90vw, 720px" />
            </div>
            <p className={styles.dateLine}><CalendarDays aria-hidden="true" />{selectedStory.dateLabel}</p>
            <div className={styles.storyBody}>
              {selectedStory.fullStory.map((paragraph, index) => <p key={`${selectedStory.id}-${index}`}>{paragraph}</p>)}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}