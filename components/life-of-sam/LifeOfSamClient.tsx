"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Music2,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import styles from "./LifeOfSamPage.module.css";
import { losBodyFont, losHeadingFont } from "./typography";
import {
  ACTIVITY_CAROUSEL,
  CONTACT_CTA_SECTION,
  COURSE_OFFERINGS,
  CROSS_DISCIPLINARY_SECTION,
  FAQ_SECTION,
  FOOTER_CONTENT,
  GALLERY_SECTION,
  HERO_CONTENT,
  HIGHLIGHT_CARDS,
  LIFE_OF_SAM_NAV,
  SCHOOL_FEATURES_SECTION,
  type FeatureItem,
  type HighlightCard,
} from "./lifeOfSamData";

const CREATIVE_MIND_CARDS = [
  {
    title: "Art in Many Forms",
    image: "/img/about/letter-art-studio.webp",
    alt: "Students creating artwork together in the SAM art studio",
    color: "bg-[#2EB0D7]",
    icon: <Palette className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Imaginative Stories",
    image: "/img/about/letter-reading.webp",
    alt: "Students sharing a book on campus",
    color: "bg-[#57752E]",
    icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Rhythms & Moves",
    image: "/img/about/letter-dance.webp",
    alt: "Students expressing themselves through dance",
    color: "bg-[#C3C431]",
    icon: <Music2 className="h-4 w-4" aria-hidden="true" />,
    darkText: true,
  },
  {
    title: "Nature's Inspiration",
    image: "/img/about/letter-botany.webp",
    alt: "Students exploring plants in the school garden",
    color: "bg-[#20709C]",
    icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  },
];

const SHOWCASE_GALLERY = {
  featured: {
    src: "/img/about/letter-art-studio.webp",
    alt: "Students creating artwork together in the SAM art studio",
  },
  items: [
    {
      src: "/img/about/special-every-child.webp",
      alt: "A young student enjoying a creative classroom activity",
      className: "col-span-1 aspect-[4/3] lg:col-span-3 lg:aspect-auto",
    },
    {
      src: "/img/about/letter-dance.webp",
      alt: "Students expressing themselves through dance",
      className: "col-span-1 aspect-[4/3] lg:col-span-3 lg:aspect-auto",
    },
    {
      src: "/img/about/letter-botany.webp",
      alt: "Students exploring plants together outdoors",
      className: "col-span-1 aspect-[4/3] lg:col-span-2 lg:aspect-auto",
    },
    {
      src: "/img/about/letter-reading.webp",
      alt: "Students sharing a book on campus",
      className: "col-span-2 aspect-[2/1] lg:col-span-5 lg:aspect-auto",
    },
    {
      src: "/img/about/letter-tech-lab.webp",
      alt: "Students learning together in the school's technology lab",
      className: "col-span-1 aspect-[4/3] lg:col-span-3 lg:aspect-auto",
    },
  ],
};

function FeatureIcon({ name }: { name: FeatureItem["iconName"] }) {
  switch (name) {
    case "book":
      return <BookOpen className="w-5 h-5" aria-hidden="true" />;
    case "users":
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case "compass":
      return <Compass className="w-5 h-5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
  }
}

function getWavyCardConfig(variant: HighlightCard["variant"]) {
  switch (variant) {
    case "ice":
      return {
        bg: "bg-[#2EB0D7]",
        shadow: "shadow-[0_22px_36px_-12px_rgba(46,176,215,0.55)]",
        text: "text-[#FFFFFF]",
        icon: <BookOpen className="w-6 h-6 text-[#FFFFFF]" aria-hidden="true" />,
        cutout: "/img/about/student-book-hero.png",
        cutoutAlt: "SAM student holding books",
      };
    case "sky":
      return {
        bg: "bg-[#57752E]",
        shadow: "shadow-[0_22px_36px_-12px_rgba(87,117,46,0.55)]",
        text: "text-[#FFFFFF]",
        icon: <Sparkles className="w-6 h-6 text-[#FFFFFF]" aria-hidden="true" />,
        cutout: "/img/about/cutout-cheering-boy.png",
        cutoutAlt: "Smiling SAM student cheering",
      };
    case "gold":
      return {
        bg: "bg-[#C3C431]",
        shadow: "shadow-[0_22px_36px_-12px_rgba(195,196,49,0.55)]",
        text: "text-[#1C2D43]",
        icon: <Compass className="w-6 h-6 text-[#1C2D43]" aria-hidden="true" />,
        cutout: "/img/about/cutout-hula-student.png",
        cutoutAlt: "SAM student in outdoor activity",
      };
    case "olive":
      return {
        bg: "bg-[#20709C]",
        shadow: "shadow-[0_22px_36px_-12px_rgba(32,112,156,0.55)]",
        text: "text-[#FFFFFF]",
        icon: <GraduationCap className="w-6 h-6 text-[#FFFFFF]" aria-hidden="true" />,
        cutout: "/img/footerimg.png",
        cutoutAlt: "SAM Universe students",
      };
  }
}

function getRingColor(variant: "ocean" | "cyan" | "gold" | "olive") {
  switch (variant) {
    case "ocean":
      return "border-[#20709C]";
    case "cyan":
      return "border-[#2EB0D7]";
    case "gold":
      return "border-[#C3C431]";
    case "olive":
      return "border-[#57752E]";
  }
}

export default function LifeOfSamClient({
  replaceHeroWithImage = false,
  useSiteWideChrome = false,
  showCrossDisciplinarySection = true,
  showCreativeMindsSection = false,
  showSchoolActivitiesSection = true,
  showHighlightsSection = true,
  showcaseGallery = false,
}: {
  replaceHeroWithImage?: boolean;
  useSiteWideChrome?: boolean;
  showCrossDisciplinarySection?: boolean;
  showCreativeMindsSection?: boolean;
  showSchoolActivitiesSection?: boolean;
  showHighlightsSection?: boolean;
  showcaseGallery?: boolean;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_SECTION.items[0].id);
  const [emailInput, setEmailInput] = useState("");
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const courseCarouselViewportRef = useRef<HTMLDivElement | null>(null);
  const courseCarouselRef = useRef<HTMLDivElement | null>(null);
  const coursePauseUntilRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollCarousel = (
    _ref: React.RefObject<HTMLDivElement | null>,
    direction: "prev" | "next"
  ) => {
    const track = courseCarouselRef.current;
    if (!track) return;

    coursePauseUntilRef.current = performance.now() + 3500;

    const firstCard = track.querySelector<HTMLElement>("[data-course-original]");
    const firstDuplicate = track.querySelector<HTMLElement>("[data-course-duplicate]");
    if (!firstCard || !firstDuplicate) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 20;
    const step = firstCard.offsetWidth + gap;
    const pendingTarget = track.dataset.manualTarget;
    const currentPosition = pendingTarget === undefined
      ? Number(track.dataset.position || "0")
      : Number(pendingTarget);
    const target = direction === "next" ? currentPosition + step : currentPosition - step;
    track.dataset.manualTarget = String(target);
  };

  useEffect(() => {
    const viewport = courseCarouselViewportRef.current;
    const track = courseCarouselRef.current;
    if (!viewport || !track) return;

    let animationFrame = 0;
    let previousTime = performance.now();
    let offset = 0;
    let sectionVisible = true;
    let pageVisible = true;
    let touchStartX = 0;
    let touchOffset = 0;

    const firstOriginal = track.querySelector<HTMLElement>("[data-course-original]");
    const firstDuplicate = track.querySelector<HTMLElement>("[data-course-duplicate]");
    if (!firstOriginal || !firstDuplicate) return;

    const getLoopWidth = () => firstDuplicate.offsetLeft - firstOriginal.offsetLeft;

    const applyOffset = () => {
      const loopWidth = getLoopWidth();
      if (loopWidth <= 0) return;
      const visibleOffset = ((offset % loopWidth) + loopWidth) % loopWidth;
      track.dataset.offset = String(visibleOffset);
      track.dataset.position = String(offset);
      track.style.transform = `translate3d(${-visibleOffset}px, 0, 0)`;
    };

    const animate = (currentTime: number) => {
      const elapsed = Math.min((currentTime - previousTime) / 1000, 0.05);
      previousTime = currentTime;

      const manualTarget = track.dataset.manualTarget;
      if (manualTarget !== undefined) {
        const target = Number(manualTarget);
        const distance = target - offset;
        if (Math.abs(distance) < 0.5) {
          offset = target;
          delete track.dataset.manualTarget;
        } else {
          offset += distance * Math.min(1, elapsed * 9);
        }
        applyOffset();
      } else if (
        sectionVisible &&
        pageVisible &&
        !document.hidden &&
        currentTime >= coursePauseUntilRef.current
      ) {
        offset += elapsed * 58;
        applyOffset();
      }

      animationFrame = requestAnimationFrame(animate);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartX = event.touches[0]?.clientX ?? 0;
      touchOffset = offset;
      delete track.dataset.manualTarget;
      coursePauseUntilRef.current = performance.now() + 3500;
    };
    const onTouchMove = (event: TouchEvent) => {
      const clientX = event.touches[0]?.clientX ?? touchStartX;
      offset = touchOffset - (clientX - touchStartX);
      applyOffset();
    };
    const onTouchEnd = () => {
      previousTime = performance.now();
      coursePauseUntilRef.current = performance.now() + 3500;
    };
    const onResize = () => applyOffset();

    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: true });
    viewport.addEventListener("touchend", onTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("resize", onResize);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { sectionVisible = entry.isIntersecting; },
      { threshold: 0.25 }
    );
    visibilityObserver.observe(viewport);

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      previousTime = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    applyOffset();
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      visibilityObserver.disconnect();
    };
  }, []);

  const handleContactMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("SAM Universe School – Life of SAM Enquiry");
    const body = encodeURIComponent(
      emailInput.trim()
        ? `Hello SAM Universe Team,\n\nPlease share updates and admissions information with me at: ${emailInput.trim()}\n`
        : "Hello SAM Universe Team,\n\nI would like to learn more about Sri Aurobindo Mira Universal School.\n"
    );
    window.location.href = `mailto:${FOOTER_CONTENT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className={`${styles.losPageRoot} ${losHeadingFont.variable} ${losBodyFont.variable}`}
    >
      {/* ═══════════════════════════════════════════════════════════
          2. COMPACT NAVIGATION BAR
         ═══════════════════════════════════════════════════════════ */}
      {!useSiteWideChrome && (
      <header className={styles.stickyNav}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C3C431] rounded-lg"
            aria-label="Sri Aurobindo Mira Universal School Home"
          >
            <div className="relative w-[112px] sm:w-[136px] h-[44px] sm:h-[52px]">
              <Image
                src="/img/logo.png"
                alt="Sri Aurobindo Mira Universal School Logo"
                fill
                priority
                sizes="136px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Life of SAM Navigation">
            {LIFE_OF_SAM_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.navLink} ${item.active ? styles.navLinkActive : ""}`}
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/about-us"
              className={`${styles.btnPrimary} hidden sm:inline-flex px-5 py-2.5 text-sm`}
            >
              <span>Explore Our School</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#95D3E8] bg-[#EAF5F8] text-[#1C2D43] hover:bg-[#95D3E8]/40 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#95D3E8] bg-[#FFFFFF] px-4 py-4 space-y-2 shadow-[0_16px_32px_-12px_rgba(28,45,67,0.18)]">
            {LIFE_OF_SAM_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  item.active
                    ? "bg-[#EAF5F8] text-[#20709C] border-l-4 border-[#C3C431]"
                    : "text-[#1C2D43] hover:bg-[#EAF5F8]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/about-us"
                onClick={() => setMobileMenuOpen(false)}
                className={`${styles.btnPrimary} w-full py-3 text-sm`}
              >
                <span>Explore Our School</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </header>
      )}

      <main
        id="life-of-sam-main"
        className={useSiteWideChrome ? styles.mainWithSiteWideNav : undefined}
      >
        {/* ═══════════════════════════════════════════════════════════
            3. HERO SECTION
           ═══════════════════════════════════════════════════════════ */}
        {replaceHeroWithImage ? (
          <section className={styles.schoolHero}>
            <Image
              src="/pages/sam-hero.webp"
              alt="Sri Aurobindo Mira Universal School"
              width={1672}
              height={941}
              priority
              unoptimized
              sizes="100vw"
              className={styles.schoolHeroImage}
            />
          </section>
        ) : (
          <section className="bg-[#FFFFFF] pt-6 sm:pt-10 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
          <div className={`${styles.heroBanner} relative mx-auto max-w-[1320px] rounded-[32px] sm:rounded-[40px] px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 overflow-hidden`}>
            {/* Organic circular decorative shapes */}
            <div
              className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#95D3E8]/35"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#C3C431]/20"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#95D3E8] shadow-[0_4px_12px_-4px_rgba(28,45,67,0.12)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C3C431]" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-wider uppercase text-[#20709C]">
                    {HERO_CONTENT.eyebrow}
                  </span>
                </div>

                <h1 className={`${styles.headingFont} text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#1C2D43] leading-[1.1] tracking-tight`}>
                  {HERO_CONTENT.heading}
                </h1>

                <p className="text-base sm:text-lg text-[#1C2D43]/85 leading-relaxed max-w-xl">
                  {HERO_CONTENT.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={HERO_CONTENT.primaryCta.href}
                    className={`${styles.btnPrimary} px-7 py-3.5 text-sm sm:text-base`}
                  >
                    <span>{HERO_CONTENT.primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={HERO_CONTENT.secondaryCta.href}
                    className={`${styles.btnSecondary} px-7 py-3.5 text-sm sm:text-base`}
                  >
                    <span>{HERO_CONTENT.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              {/* Right Dual Photographs + Organic Shapes + Floating Icons */}
              <div className="lg:col-span-6 relative">
                <div className="relative grid grid-cols-12 gap-4 items-center">
                  {/* Large Organic Circle Behind Photos */}
                  <div
                    className="pointer-events-none absolute inset-4 rounded-full bg-[#2EB0D7]/18"
                    aria-hidden="true"
                  />

                  {/* Floating Educational Badge Top Left */}
                  <div
                    className={`${styles.floatShape} hidden sm:flex absolute -top-4 left-2 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border border-[#95D3E8] shadow-[0_12px_24px_-8px_rgba(28,45,67,0.18)]`}
                    aria-hidden="true"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#EAF5F8] text-[#20709C] flex items-center justify-center">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-[#1C2D43]">Joyful Inquiry</span>
                  </div>

                  {/* Floating Educational Badge Bottom Right */}
                  <div
                    className={`${styles.floatShapeDelayed} hidden sm:flex absolute -bottom-4 right-2 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border border-[#C3C431] shadow-[0_12px_24px_-8px_rgba(28,45,67,0.18)]`}
                    aria-hidden="true"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#C3C431]/25 text-[#57752E] flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-[#1C2D43]">Life at SAM</span>
                  </div>

                  {/* Photo 1 */}
                  <div className="col-span-7 relative aspect-[4/5] rounded-[28px] overflow-hidden border-4 border-[#FFFFFF] shadow-[0_24px_48px_-16px_rgba(28,45,67,0.25)]">
                    <Image
                      src={HERO_CONTENT.mainPhoto.src}
                      alt={HERO_CONTENT.mainPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 58vw, 30vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Photo 2 */}
                  <div className="col-span-5 relative aspect-[3/4] rounded-[28px] overflow-hidden border-4 border-[#FFFFFF] shadow-[0_24px_48px_-16px_rgba(28,45,67,0.22)] translate-y-6">
                    <Image
                      src={HERO_CONTENT.secondaryPhoto.src}
                      alt={HERO_CONTENT.secondaryPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 42vw, 22vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          </section>
        )}

        {showCreativeMindsSection && (
          <section
            aria-labelledby="creative-minds-heading"
            className="relative overflow-hidden bg-[#FFFFFF] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
          >
            <div className="mx-auto max-w-[1320px]">
              <div className="mb-10 flex items-center justify-between gap-4">
                <h2
                  id="creative-minds-heading"
                  className={`${styles.headingFont} text-2xl font-extrabold leading-tight text-[#1C2D43] sm:text-3xl lg:text-[2.1rem]`}
                >
                  Creative Minds: Art and Imagination for Kids
                </h2>
                <Sparkles
                  className="hidden h-6 w-6 shrink-0 text-[#2EB0D7] sm:block"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_120px] lg:gap-6">
                {CREATIVE_MIND_CARDS.map((card) => (
                  <article
                    key={card.title}
                    className={`relative isolate h-[196px] overflow-hidden rounded-[26px_16px_24px_18px] p-5 shadow-[0_16px_30px_-14px_rgba(28,45,67,0.3)] transition-transform duration-300 hover:-translate-y-1.5 sm:h-[210px] sm:p-6 ${card.color} ${card.darkText ? "text-[#1C2D43]" : "text-[#FFFFFF]"}`}
                  >
                    <div className="absolute bottom-0 right-0 h-[126px] w-[46%] overflow-hidden rounded-tl-[64px] sm:h-[138px]">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 42vw, (max-width: 1024px) 24vw, 180px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative z-10 max-w-[56%]">
                      <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF]/20">
                        {card.icon}
                      </span>
                      <h3 className={`${styles.headingFont} text-lg font-extrabold leading-snug sm:text-xl`}>
                        {card.title}
                      </h3>
                    </div>
                  </article>
                ))}

                <Link
                  href="/why-sam-universe"
                  className="col-span-1 flex items-center justify-center gap-3 rounded-xl py-2 text-sm font-bold text-[#1C2D43] transition-colors hover:text-[#20709C] sm:col-span-2 lg:col-span-1 lg:flex-col lg:gap-2.5"
                >
                  <span className={`${styles.wavyBrowseBtn} flex h-14 w-14 items-center justify-center bg-[#20709C] text-[#FFFFFF] shadow-[0_12px_24px_-8px_rgba(32,112,156,0.45)] hover:bg-[#1C2D43]`}>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="whitespace-nowrap">Browse more</span>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════════════════════
            4. SCHOOL HIGHLIGHTS CARDS (Exact 2nd-Image Wavy Card Row)
           ═══════════════════════════════════════════════════════════ */}
        {showHighlightsSection && (
        <section id="highlights" className="relative bg-[#FFFFFF] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="mx-auto max-w-[1320px] relative">
            {/* Top Header + Subtle Decorative Doodles */}
            <div className="flex items-start justify-between gap-4 mb-10">
              <h2 className={`${styles.headingFont} text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-[#1C2D43]`}>
                Creative Minds: Learning &amp; Imagination at SAM
              </h2>

              <div className="hidden sm:flex items-center gap-3 pt-1" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#C3C431]" />
                <Sparkles className="w-5 h-5 text-[#2EB0D7]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#95D3E8]" />
              </div>
            </div>

            {/* 4 Wavy Cards + Browse More Action */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {HIGHLIGHT_CARDS.map((card) => {
                  const cfg = getWavyCardConfig(card.variant);
                  return (
                    <Link
                      key={card.id}
                      href="/about-us"
                      className={`${styles.wavyCard} ${cfg.bg} ${cfg.shadow} relative h-[210px] p-5 flex flex-col justify-between overflow-visible group`}
                    >
                      {/* Top-left crisp icon */}
                      <div className="relative z-10 w-10 h-10 rounded-xl bg-[#FFFFFF]/20 flex items-center justify-center">
                        {cfg.icon}
                      </div>

                      {/* Left-aligned bold title */}
                      <div className="relative z-10 max-w-[54%] pb-1">
                        <h3 className={`${styles.headingFont} text-lg font-extrabold leading-snug ${cfg.text}`}>
                          {card.title}
                        </h3>
                      </div>

                      {/* Bottom-right student cutout character */}
                      <div className="pointer-events-none absolute bottom-0 right-1 w-[124px] h-[146px] transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={cfg.cutout}
                          alt={cfg.cutoutAlt}
                          fill
                          sizes="130px"
                          className="object-contain object-bottom"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Right-side "Browse more" wavy arrow button */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center gap-2.5 pt-2 lg:pt-0">
                <Link
                  href="/about-us"
                  aria-label="Browse more about SAM Universe School"
                  className={`${styles.wavyBrowseBtn} w-14 h-14 bg-[#20709C] hover:bg-[#1C2D43] text-[#FFFFFF] shadow-[0_14px_28px_-8px_rgba(32,112,156,0.5)] flex items-center justify-center`}
                >
                  <ArrowRight className="w-6 h-6" aria-hidden="true" />
                </Link>
                <span className="text-xs font-bold text-[#1C2D43]">Browse more</span>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* ═══════════════════════════════════════════════════════════
            5. BENEFITS / SCHOOL FEATURES SECTION (Reference Staggered Wavy Layout)
           ═══════════════════════════════════════════════════════════ */}
        <section className="relative bg-[#EAF5F8] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Top-left decorative pencil illustration (strictly 8-colour palette) */}
          <div className="pointer-events-none hidden md:block absolute top-6 -left-3 w-20 h-24 rotate-[28deg]" aria-hidden="true">
            <svg viewBox="0 0 64 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
              <rect x="20" y="24" width="24" height="52" rx="4" fill="#C3C431" />
              <rect x="26" y="24" width="6" height="52" fill="#FFFFFF" fillOpacity="0.25" />
              <rect x="20" y="72" width="24" height="8" fill="#95D3E8" />
              <rect x="20" y="80" width="24" height="10" rx="4" fill="#20709C" />
              <path d="M20 24L32 4L44 24H20Z" fill="#FFFFFF" />
              <path d="M28 11L32 4L36 11H28Z" fill="#1C2D43" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className={`${styles.headingFont} text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1C2D43] leading-[1.15]`}>
                <span className="relative inline-block text-[#20709C] mr-2">
                  Benefits
                  <svg
                    viewBox="0 0 160 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#C3C431]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9C40 3 105 2 157 7"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                of Learning at SAM
              </h2>

              <p className="text-base sm:text-lg text-[#1C2D43]/80 leading-relaxed max-w-md">
                {SCHOOL_FEATURES_SECTION.intro} {SCHOOL_FEATURES_SECTION.description}
              </p>

              <div className="pt-2">
                <Link
                  href={SCHOOL_FEATURES_SECTION.cta.href}
                  className={`${styles.wavyCtaBtn} px-8 py-3.5 text-sm`}
                >
                  <span>{SCHOOL_FEATURES_SECTION.cta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Staggered 2x2 Wavy White Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SCHOOL_FEATURES_SECTION.cards.map((item, idx) => {
                const iconBoxStyles = [
                  "bg-[#20709C] text-[#FFFFFF]",
                  "bg-[#C3C431] text-[#1C2D43]",
                  "bg-[#2EB0D7] text-[#FFFFFF]",
                  "bg-[#57752E] text-[#FFFFFF]",
                ][idx % 4];

                const staggerClass =
                  idx < 2 ? "lg:translate-x-4" : "lg:-translate-x-4";

                const cornerDotColor = [
                  "bg-[#2EB0D7]",
                  "bg-[#C3C431]",
                  "bg-[#95D3E8]",
                  "bg-[#57752E]",
                ][idx % 4];

                return (
                  <div
                    key={item.id}
                    className={`${styles.wavyWhiteCard} ${staggerClass} relative p-6 sm:p-7 space-y-4`}
                  >
                    {/* Tiny corner accent dot */}
                    <span
                      className={`pointer-events-none absolute top-4 right-5 w-2 h-2 rounded-full ${cornerDotColor}`}
                      aria-hidden="true"
                    />

                    {/* Icon + Heading Row */}
                    <div className="flex items-center gap-3.5 pr-4">
                      <div
                        className={`${styles.wavyIconBox} ${iconBoxStyles} w-11 h-11 shrink-0 flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(28,45,67,0.28)]`}
                      >
                        <FeatureIcon name={item.iconName} />
                      </div>
                      <h3 className={`${styles.headingFont} text-lg font-extrabold text-[#1C2D43] leading-snug`}>
                        {item.title}
                      </h3>
                    </div>

                    {/* Short Supporting Text */}
                    <p className="text-sm text-[#1C2D43]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            6. CROSS-DISCIPLINARY LEARNING SECTION (Split Layout)
           ═══════════════════════════════════════════════════════════ */}
        {showCrossDisciplinarySection && (
        <section className="bg-[#FFFFFF] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Asymmetrical 4-Image Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 space-y-4">
                <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden border border-[#95D3E8] shadow-[0_18px_36px_-14px_rgba(28,45,67,0.2)]">
                  <Image
                    src={CROSS_DISCIPLINARY_SECTION.collage[0].src}
                    alt={CROSS_DISCIPLINARY_SECTION.collage[0].alt}
                    fill
                    sizes="(max-width: 1024px) 58vw, 28vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden border border-[#95D3E8] shadow-[0_18px_36px_-14px_rgba(28,45,67,0.18)]">
                  <Image
                    src={CROSS_DISCIPLINARY_SECTION.collage[2].src}
                    alt={CROSS_DISCIPLINARY_SECTION.collage[2].alt}
                    fill
                    sizes="(max-width: 1024px) 58vw, 28vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="col-span-5 space-y-4 pt-6">
                <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden border border-[#95D3E8] shadow-[0_18px_36px_-14px_rgba(28,45,67,0.2)]">
                  <Image
                    src={CROSS_DISCIPLINARY_SECTION.collage[1].src}
                    alt={CROSS_DISCIPLINARY_SECTION.collage[1].alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="relative aspect-square rounded-[24px] overflow-hidden border border-[#95D3E8] shadow-[0_18px_36px_-14px_rgba(28,45,67,0.18)]">
                  <Image
                    src={CROSS_DISCIPLINARY_SECTION.collage[3].src}
                    alt={CROSS_DISCIPLINARY_SECTION.collage[3].alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Right Learning Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-xs font-bold tracking-wider uppercase text-[#20709C]">
                {CROSS_DISCIPLINARY_SECTION.eyebrow}
              </span>
              <h2 className={`${styles.headingFont} text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#1C2D43] leading-tight`}>
                {CROSS_DISCIPLINARY_SECTION.heading}
              </h2>
              <p className="text-base sm:text-lg text-[#1C2D43]/85 leading-relaxed">
                {CROSS_DISCIPLINARY_SECTION.description}
              </p>

              <ul className="space-y-4 pt-2">
                {CROSS_DISCIPLINARY_SECTION.pillars.map((pillar, i) => (
                  <li key={pillar.title} className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                        i % 2 === 0
                          ? "bg-[#20709C] text-[#FFFFFF]"
                          : "bg-[#C3C431] text-[#1C2D43]"
                      }`}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#1C2D43]">{pillar.title}</h3>
                      <p className="text-sm text-[#1C2D43]/80 leading-relaxed">{pillar.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={CROSS_DISCIPLINARY_SECTION.cta.href}
                  className={`${styles.btnPrimary} px-7 py-3.5 text-sm`}
                >
                  <span>{CROSS_DISCIPLINARY_SECTION.cta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* ── Second Curriculum Section: 4-Photo Collage + 3 Highlights + Student Cutout ── */}
          <div className="mt-16 sm:mt-20 rounded-[32px] bg-[#FFFFFF] border border-[#95D3E8]/65 shadow-[0_24px_56px_-20px_rgba(28,45,67,0.12)] px-6 sm:px-10 lg:px-12 py-10 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left: 4-Photo Asymmetrical Collage with Organic Blobs */}
              <div className="lg:col-span-4 relative">
                {/* Decorative Ocean/Cyan blob top-left */}
                <div
                  className="pointer-events-none absolute -left-3 top-5 w-14 h-24 rounded-full bg-[#2EB0D7]"
                  aria-hidden="true"
                />
                {/* Decorative Golden Yellow blob right */}
                <div
                  className="pointer-events-none absolute -right-2 top-3 w-12 h-24 rounded-full bg-[#C3C431]"
                  aria-hidden="true"
                />
                {/* Decorative Olive/Gold blob bottom-right */}
                <div
                  className="pointer-events-none absolute -right-2 bottom-4 w-12 h-24 rounded-full bg-[#C3C431]"
                  aria-hidden="true"
                />

                {/* Burst accent lines top-right */}
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  className="pointer-events-none hidden sm:block absolute -right-7 top-6 w-6 h-6 text-[#2EB0D7]"
                  aria-hidden="true"
                >
                  <path d="M4 14H14M6 6L13 11M6 22L13 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>

                {/* Burst accent lines bottom-left */}
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  className="pointer-events-none hidden sm:block absolute -left-7 bottom-6 w-6 h-6 text-[#C3C431]"
                  aria-hidden="true"
                >
                  <path d="M24 14H14M22 6L15 11M22 22L15 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>

                <div className="relative z-10 grid grid-cols-2 gap-3.5 items-center">
                  <div className={`${styles.curriculumBlobCard} relative aspect-[4/3] overflow-hidden border-2 border-[#FFFFFF]`}>
                    <Image
                      src="/img/about/letter-art-studio.webp"
                      alt="Students painting in the SAM art studio"
                      fill
                      sizes="(max-width: 1024px) 44vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={`${styles.curriculumBlobCard} relative aspect-[4/3] overflow-hidden border-2 border-[#FFFFFF] translate-y-1`}>
                    <Image
                      src="/img/about/letter-tech-lab.webp"
                      alt="Students experimenting in the science and technology lab"
                      fill
                      sizes="(max-width: 1024px) 44vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={`${styles.curriculumBlobCard} relative aspect-[4/3] overflow-hidden border-2 border-[#FFFFFF] -translate-y-1`}>
                    <Image
                      src="/img/about/letter-reading.webp"
                      alt="Students reading together on campus"
                      fill
                      sizes="(max-width: 1024px) 44vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={`${styles.curriculumBlobCard} relative aspect-[4/3] overflow-hidden border-2 border-[#FFFFFF]`}>
                    <Image
                      src="/img/about/letter-botany.webp"
                      alt="SAM students exploring plants in the school garden"
                      fill
                      sizes="(max-width: 1024px) 44vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Middle: Heading, Description, 3 Feature Highlights & Learn More CTA */}
              <div className="lg:col-span-5 space-y-5">
                <h3 className={`${styles.headingFont} text-2xl sm:text-3xl font-extrabold text-[#1C2D43] leading-tight`}>
                  Cross Disciplinary Curriculum
                </h3>
                <p className="text-sm sm:text-base text-[#1C2D43]/80 leading-relaxed">
                  Let every child explore ideas across subjects—combining curiosity, hands-on inquiry, and joyful discovery.
                </p>

                <div className="space-y-4 pt-1">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#20709C] text-[#FFFFFF] shrink-0 flex items-center justify-center shadow-[0_8px_16px_-6px_rgba(32,112,156,0.45)]">
                      <TrendingUp className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[#1C2D43]">Digital Growth</h4>
                      <p className="text-xs sm:text-sm text-[#1C2D43]/75">
                        Smart learning with modern tools and technology.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#C3C431] text-[#1C2D43] shrink-0 flex items-center justify-center shadow-[0_8px_16px_-6px_rgba(195,196,49,0.45)]">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[#1C2D43]">Trusted Surroundings</h4>
                      <p className="text-xs sm:text-sm text-[#1C2D43]/75">
                        A safe and caring environment for every learner.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#2EB0D7] text-[#FFFFFF] shrink-0 flex items-center justify-center shadow-[0_8px_16px_-6px_rgba(46,176,215,0.45)]">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[#1C2D43]">Prepared Learning Spaces</h4>
                      <p className="text-xs sm:text-sm text-[#1C2D43]/75">
                        Well-equipped classrooms for future-ready education.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/why-sam-universe"
                    className={`${styles.btnPrimary} px-6 py-3 text-sm`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right: Student Photograph with Soft Sky-Blue Circular Backdrop */}
              <div className="lg:col-span-3 flex items-center justify-center relative">
                <div className="relative w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center">
                  {/* Golden Yellow burst lines top-right */}
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    className="pointer-events-none absolute -top-2 -right-2 z-20 w-7 h-7 text-[#C3C431]"
                    aria-hidden="true"
                  >
                    <path d="M6 20L14 12M12 24L22 18M4 12L8 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>

                  {/* Circular Student Portrait framed with Sky Blue ring */}
                  <div className="relative w-full h-full rounded-full overflow-hidden border-[12px] border-[#95D3E8]/45 bg-[#EAF5F8] shadow-[0_24px_48px_-16px_rgba(28,45,67,0.22)]">
                    <Image
                      src="/img/about/special-every-child.webp"
                      alt="SAM Universe students smiling on campus"
                      fill
                      sizes="260px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* ═══════════════════════════════════════════════════════════
            7. EXPLORE SCHOOL ACTIVITIES (Horizontal Carousel)
           ═══════════════════════════════════════════════════════════ */}
        {showSchoolActivitiesSection && (
        <section className="bg-[#EAF5F8] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#95D3E8] text-xs font-bold tracking-wider uppercase text-[#20709C]">
                  STUDENT ACTIVITIES
                </span>
                <h2 className={`${styles.headingFont} text-3xl sm:text-4xl font-extrabold text-[#1C2D43]`}>
                  Explore School Activities
                </h2>
                <p className="text-base text-[#1C2D43]/85">
                  Swipe or scroll through the everyday clubs, sports, arts, and celebrations that shape life at SAM.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollCarousel(carouselRef, "prev")}
                  className="w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#95D3E8] text-[#1C2D43] hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Previous school activity"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(carouselRef, "next")}
                  className="w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#95D3E8] text-[#1C2D43] hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Next school activity"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className={`${styles.carouselTrack} lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible`}
              tabIndex={0}
              aria-label="School activities carousel"
            >
              {ACTIVITY_CAROUSEL.map((slide) => (
                <div
                  key={slide.id}
                  className="shrink-0 w-[210px] sm:w-[225px] lg:w-auto snap-start flex flex-col items-center text-center group"
                >
                  <div
                    className={`relative w-[184px] h-[204px] sm:w-[196px] sm:h-[216px] rounded-[999px] overflow-hidden border-4 ${getRingColor(
                      slide.ringVariant
                    )} bg-[#FFFFFF] p-1.5 shadow-[0_16px_32px_-12px_rgba(28,45,67,0.18)]`}
                  >
                    <div className="relative w-full h-full rounded-[999px] overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        sizes="(max-width: 1024px) 220px, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <h3 className={`${styles.headingFont} mt-4 text-lg font-bold text-[#1C2D43]`}>
                    {slide.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#20709C] mt-0.5">
                    {slide.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ═══════════════════════════════════════════════════════════
            7B. COURSE OFFERINGS SECTION (6 Organic Blob Cards Carousel)
           ═══════════════════════════════════════════════════════════ */}
        <section className="relative bg-[#FFFFFF] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Soft Sky Blue organic corner blobs */}
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#95D3E8]/30"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-[#2EB0D7]/20"
            aria-hidden="true"
          />

          {/* Top-left paper plane SVG (strictly 8-colour palette) */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="pointer-events-none hidden md:block absolute top-14 left-10 w-10 h-10 text-[#20709C]"
            aria-hidden="true"
          >
            <path d="M42 8L6 22L20 27L25 41L42 8Z" fill="currentColor" fillOpacity="0.85" />
            <path d="M42 8L20 27" stroke="#95D3E8" strokeWidth="2" />
          </svg>

          <div className="relative z-10 mx-auto max-w-[1320px]">
            {/* Centred Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <h2 className={`${styles.headingFont} text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-[#1C2D43] leading-snug`}>
                Navigate Your Path to Success: Explore Our Extensive{" "}
                <span className="text-[#C3C431]">Course Offerings</span>
              </h2>
            </div>

            {/* Carousel Row with Left & Right Wavy Arrow Controls */}
            <div className="relative flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => scrollCarousel(courseCarouselRef, "prev")}
                aria-label="Previous course offering"
                className={`${styles.wavyBrowseBtn} hidden sm:flex w-10 h-10 shrink-0 bg-[#20709C] hover:bg-[#1C2D43] text-[#FFFFFF] shadow-[0_10px_20px_-6px_rgba(32,112,156,0.45)] items-center justify-center cursor-pointer`}
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div
                ref={courseCarouselViewportRef}
                className={`${styles.courseCarouselViewport} min-w-0 flex-1 py-3`}
                tabIndex={0}
                aria-label="Course offerings carousel"
              >
                <div
                  ref={courseCarouselRef}
                  className={`${styles.courseMarqueeTrack} flex w-max gap-5 will-change-transform`}
                >
                {[...COURSE_OFFERINGS, ...COURSE_OFFERINGS].map((course, duplicateIndex) => (
                  <div
                    key={`${course.id}-${duplicateIndex}`}
                    data-course-card
                    data-course-original={duplicateIndex < COURSE_OFFERINGS.length ? "" : undefined}
                    data-course-duplicate={duplicateIndex >= COURSE_OFFERINGS.length ? "" : undefined}
                    aria-hidden={duplicateIndex >= COURSE_OFFERINGS.length ? true : undefined}
                    className={`${styles.courseCard} shrink-0 w-[176px] flex flex-col items-center text-center group`}
                  >
                    <div
                      className={`${styles.courseBlobFrame} relative h-[154px] w-[154px] rounded-full p-1.5 bg-[#FFFFFF]`}
                      style={{ border: `4px solid ${course.ringColor}` }}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={course.image}
                          alt={course.alt}
                          fill
                          sizes="170px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <h3 className={`${styles.courseTitle} ${styles.headingFont} mt-4 text-sm sm:text-base font-bold text-[#1C2D43]`}>
                      {course.title}
                    </h3>
                  </div>
                ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollCarousel(courseCarouselRef, "next")}
                aria-label="Next course offering"
                className={`${styles.wavyBrowseBtn} hidden sm:flex w-10 h-10 shrink-0 bg-[#20709C] hover:bg-[#1C2D43] text-[#FFFFFF] shadow-[0_10px_20px_-6px_rgba(32,112,156,0.45)] items-center justify-center cursor-pointer`}
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Carousel Controls */}
            <div className="flex sm:hidden items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => scrollCarousel(courseCarouselRef, "prev")}
                aria-label="Previous course offering"
                className={`${styles.wavyBrowseBtn} w-10 h-10 bg-[#20709C] text-[#FFFFFF] flex items-center justify-center cursor-pointer`}
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(courseCarouselRef, "next")}
                aria-label="Next course offering"
                className={`${styles.wavyBrowseBtn} w-10 h-10 bg-[#20709C] text-[#FFFFFF] flex items-center justify-center cursor-pointer`}
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            8. SCHOOL LIFE PHOTO GALLERY (Masonry-style)
           ═══════════════════════════════════════════════════════════ */}
        <section id="school-gallery" className="bg-[#FFFFFF] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1320px]">
            {showcaseGallery ? (
              <>
                <div className="mb-8 flex items-start justify-between gap-5">
                  <h2 className={`${styles.headingFont} max-w-3xl text-2xl font-extrabold leading-tight text-[#1C2D43] sm:text-3xl`}>
                    Our Showcase: A Journey Through
                    <span className="block text-[#20709C]">Art and Imagination</span>
                  </h2>
                  <div className="flex shrink-0 flex-col items-end gap-3">
                    <GraduationCap
                      className="h-7 w-7 text-[#95D3E8]"
                      aria-hidden="true"
                    />
                    <Link
                      href={GALLERY_SECTION.viewMoreHref}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C2D43] transition-colors hover:text-[#20709C]"
                    >
                      <span>View more</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:h-[460px] lg:grid-cols-12 lg:grid-rows-2 lg:gap-4">
                  <div className="group relative col-span-2 aspect-[4/3] overflow-hidden rounded-[20px] border border-[#95D3E8]/60 shadow-[0_14px_30px_-14px_rgba(28,45,67,0.18)] lg:col-span-4 lg:row-span-2 lg:aspect-auto">
                    <Image
                      src={SHOWCASE_GALLERY.featured.src}
                      alt={SHOWCASE_GALLERY.featured.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 34vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {SHOWCASE_GALLERY.items.map((item) => (
                    <div
                      key={item.src}
                      className={`group relative overflow-hidden rounded-[18px] border border-[#95D3E8]/60 shadow-[0_12px_26px_-14px_rgba(28,45,67,0.16)] ${item.className}`}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 22vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div className="max-w-2xl space-y-3">
                    <span className="inline-block rounded-full border border-[#95D3E8] bg-[#EAF5F8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#20709C]">
                      {GALLERY_SECTION.eyebrow}
                    </span>
                    <h2 className={`${styles.headingFont} text-3xl font-extrabold text-[#1C2D43] sm:text-4xl`}>
                      {GALLERY_SECTION.heading}
                    </h2>
                  </div>

                  <Link
                    href={GALLERY_SECTION.viewMoreHref}
                    className={`${styles.btnSecondary} self-start px-6 py-3 text-sm sm:self-auto`}
                  >
                    <span>View More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] border border-[#95D3E8] shadow-[0_20px_44px_-16px_rgba(28,45,67,0.2)] lg:col-span-5 lg:aspect-auto lg:min-h-[460px]">
                    <Image
                      src={GALLERY_SECTION.featured.src}
                      alt={GALLERY_SECTION.featured.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C2D43]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-5 rounded-full bg-[#FFFFFF]/90 px-3.5 py-1.5 text-xs font-bold text-[#1C2D43]">
                      {GALLERY_SECTION.featured.caption}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-5 sm:grid-cols-6 lg:col-span-7">
                    {GALLERY_SECTION.items.map((item, idx) => {
                      const spanClass =
                        idx < 2
                          ? "col-span-1 aspect-[4/3] sm:col-span-3"
                          : "col-span-1 aspect-[4/3] sm:col-span-2";
                      return (
                        <div
                          key={item.src}
                          className={`${spanClass} group relative overflow-hidden rounded-[24px] border border-[#95D3E8] shadow-[0_14px_30px_-14px_rgba(28,45,67,0.18)]`}
                        >
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 22vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1C2D43]/70 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-3 rounded-full bg-[#FFFFFF]/90 px-2.5 py-1 text-[11px] font-bold text-[#1C2D43]">
                            {item.caption}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            9. KNOW YOUR SCHOOL / FAQ SECTION (2nd-Image Wavy Photo + Blue/Gold Accordion)
           ═══════════════════════════════════════════════════════════ */}
        <section className="relative bg-[#FFFFFF] pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Landscape Wavy Photo + Top-Left Ring Accent + Subtle Bottom Doodles */}
            <div className="lg:col-span-5 relative pl-5 pt-5">
              {/* Thick Ocean Blue partial ring peeking behind top-left */}
              <div
                className="pointer-events-none absolute top-0 left-0 w-24 h-24 rounded-full border-[12px] border-[#20709C]"
                aria-hidden="true"
              />

              {/* Wavy-edged landscape photo frame */}
              <div
                className="relative z-10 aspect-[4/3] w-full overflow-hidden border-4 border-[#FFFFFF] bg-[#EAF5F8] shadow-[0_24px_52px_-16px_rgba(28,45,67,0.2)]"
                style={{ borderRadius: "34px 26px 38px 28px / 28px 38px 26px 34px" }}
              >
                <Image
                  src={FAQ_SECTION.photo.src}
                  alt={FAQ_SECTION.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Playful bottom-left doodles (strictly 8-colour palette) */}
              <div className="pointer-events-none hidden sm:flex items-center gap-6 mt-4 ml-1" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#20709C]">
                  <path d="M12 2L14.5 9L22 9.5L16 14L18 21.5L12 17L6 21.5L8 14L2 9.5L9.5 9L12 2Z" fill="currentColor" />
                </svg>
                <span className="w-2 h-2 rounded-full bg-[#C3C431]" />
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#2EB0D7]">
                  <path d="M12 2L14.5 9L22 9.5L16 14L18 21.5L12 17L6 21.5L8 14L2 9.5L9.5 9L12 2Z" fill="currentColor" />
                </svg>
              </div>
            </div>

            {/* Right Heading + Active-Header Accordion */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-xs font-bold tracking-wider uppercase text-[#20709C]">
                  {FAQ_SECTION.eyebrow}
                </span>
                <h2 className={`${styles.headingFont} text-3xl sm:text-4xl font-extrabold text-[#1C2D43]`}>
                  {FAQ_SECTION.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#1C2D43]/80 leading-relaxed">
                  {FAQ_SECTION.intro}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {FAQ_SECTION.items.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`overflow-hidden rounded-xl border transition-all ${
                        isOpen
                          ? "bg-[#FFFFFF] border-[#20709C] shadow-[0_14px_30px_-14px_rgba(32,112,156,0.25)]"
                          : "bg-[#FFFFFF] border-[#95D3E8]/70 shadow-[0_8px_20px_-12px_rgba(28,45,67,0.12)] hover:border-[#2EB0D7]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#C3C431] ${
                          isOpen
                            ? "bg-[#FFFFFF] text-[#1C2D43]"
                            : "bg-[#FFFFFF] text-[#1C2D43] hover:bg-[#EAF5F8]/70"
                        }`}
                      >
                        <span className="text-sm sm:text-base font-bold">
                          {faq.question}
                        </span>
                        <span
                          className={`${styles.wavyIconBox} w-8 h-8 shrink-0 flex items-center justify-center bg-[#C3C431] text-[#1C2D43] shadow-sm transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>
                      <div
                        id={`faq-panel-${faq.id}`}
                        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="px-5 pb-4 pt-1 text-sm text-[#1C2D43]/85 leading-[1.7] bg-[#FFFFFF]">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            10. NEWSLETTER / CONTACT CTA (Wave Top + Rounded Container)
           ═══════════════════════════════════════════════════════════ */}
        <section className={`${styles.waveWrap} pt-0 pb-6 sm:pb-8 lg:pb-10 px-4 sm:px-6 lg:px-8`}>
          {/* Scalloped / Wave Top Decorative Accent */}
          <div className="mx-auto max-w-[1320px] -mb-px overflow-hidden" aria-hidden="true">
            <svg
              viewBox="0 0 1200 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-6 sm:h-10 text-[#20709C]"
              preserveAspectRatio="none"
            >
              <path
                d="M0 48V24C100 0 200 0 300 24C400 48 500 48 600 24C700 0 800 0 900 24C1000 48 1100 48 1200 24V48H0Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-[1320px] rounded-b-[32px] sm:rounded-b-[40px] rounded-t-none bg-[#20709C] px-6 sm:px-10 lg:px-12 xl:px-14 py-7 sm:py-8 lg:py-9 text-[#FFFFFF] shadow-[0_22px_48px_-18px_rgba(28,45,67,0.32)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
              <div className="lg:col-span-7 flex min-w-0 flex-col items-start">
                <span className="inline-flex h-8 items-center px-3.5 rounded-full bg-[#1C2D43] border border-[#95D3E8] text-xs font-bold tracking-[0.12em] leading-none uppercase text-[#C3C431]">
                  {CONTACT_CTA_SECTION.eyebrow}
                </span>
                <h2 className={`${styles.headingFont} mt-4 max-w-[650px] text-[2rem] sm:text-[2.5rem] font-extrabold text-[#FFFFFF] leading-[1.12]`}>
                  {CONTACT_CTA_SECTION.heading}
                </h2>
                <p className="mt-4 max-w-[540px] text-base sm:text-[1.0625rem] text-[#EAF5F8] leading-[1.7]">
                  {CONTACT_CTA_SECTION.description}
                </p>

                <form
                  onSubmit={handleContactMailto}
                  className="mt-5 flex w-full max-w-[540px] flex-col gap-3 sm:flex-row sm:items-stretch"
                >
                  <label htmlFor="sam-enquiry-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="sam-enquiry-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email to connect..."
                    className="h-[52px] min-w-0 w-full flex-1 rounded-full border border-[#95D3E8] bg-[#FFFFFF] px-5 text-sm font-medium text-[#1C2D43] placeholder-[#20709C]/65 shadow-[0_8px_20px_-12px_rgba(28,45,67,0.35)] transition-[border-color,box-shadow] duration-200 focus:border-[#C3C431] focus:outline-none focus:ring-2 focus:ring-[#C3C431]/60"
                  />
                  <button
                    type="submit"
                    className="h-[52px] w-full shrink-0 rounded-full border border-[#C3C431] bg-[#C3C431] px-7 text-sm font-bold text-[#1C2D43] shadow-[0_10px_24px_-12px_rgba(28,45,67,0.55)] transition-[background-color,border-color,color,transform] duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3C431] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20709C] active:translate-y-px cursor-pointer sm:w-auto"
                  >
                    Email School Office
                  </button>
                </form>
              </div>

              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <div className="relative aspect-[16/10] w-full rounded-[22px] overflow-hidden border-4 border-[#95D3E8] shadow-[0_20px_40px_-14px_rgba(28,45,67,0.45)]">
                  <Image
                    src={CONTACT_CTA_SECTION.photo.src}
                    alt={CONTACT_CTA_SECTION.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════════
          11. REFERENCE-INSPIRED WAVE FOOTER (Ice White + Sky Blue Wave)
         ═══════════════════════════════════════════════════════════ */}
      <footer className="relative bg-[#EAF5F8] text-[#1C2D43] pt-16 overflow-hidden">
        {/* Top Organic Wave Edge */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 sm:h-10 text-[#FFFFFF]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0H1440V18C1280 42 1120 8 960 24C800 40 640 8 480 24C320 40 160 10 0 26V0Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Subtle Decorative Rainbow Line-Art on Right (strictly 8-colour palette) */}
        <svg
          viewBox="0 0 90 60"
          fill="none"
          className="pointer-events-none hidden lg:block absolute right-8 top-24 w-20 h-14 text-[#95D3E8]"
          aria-hidden="true"
        >
          <path d="M10 48C10 26 28 10 50 10C72 10 82 26 82 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 48C18 31 32 18 50 18C68 18 74 31 74 48" stroke="#C3C431" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 48C26 36 37 26 50 26C63 26 66 36 66 48" stroke="#2EB0D7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          {/* Top Row: Brand + 2 Rounded Info Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 items-stretch">
            {/* Left: Logo, Description & Circular Social Icons */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#C3C431] rounded-lg">
                <div className="relative w-[150px] h-[54px]">
                  <Image
                    src="/img/logo.png"
                    alt={FOOTER_CONTENT.schoolName}
                    fill
                    sizes="150px"
                    className="object-contain object-left"
                  />
                </div>
              </Link>

              <p className="text-sm text-[#1C2D43]/80 leading-relaxed max-w-xs">
                {FOOTER_CONTENT.description}
              </p>

              {/* 4 Circular Social Icons */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://www.facebook.com/samuniversalschool/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-[#2EB0D7] text-[#FFFFFF] flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(46,176,215,0.5)] hover:bg-[#20709C] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/sri_aurobindo_mira_universal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#1C2D43] border border-[#95D3E8] flex items-center justify-center hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/samuniversal"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#1C2D43] border border-[#95D3E8] flex items-center justify-center hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/school/sri-aurobindo-mira-universal-school-2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#C3C431]/30 text-[#1C2D43] border border-[#C3C431] flex items-center justify-center hover:bg-[#57752E] hover:text-[#FFFFFF] hover:border-[#57752E] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M5.2 7.7a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 9h3v11h-3V9Zm4.8 0h2.9v1.5h.1A3.2 3.2 0 0 1 14.4 8c3.1 0 3.7 2 3.7 4.7V20h-3v-6.5c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V20h-3V9Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Card 1: Campus Contact Card */}
            <div className="lg:col-span-4 rounded-2xl border border-[#95D3E8] bg-[#FFFFFF]/70 p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(28,45,67,0.12)] flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className={`${styles.headingFont} text-base font-bold text-[#1C2D43]`}>
                    {FOOTER_CONTENT.schoolName}
                  </h3>
                  <div className="w-10 h-0.5 bg-[#C3C431] mt-1.5 rounded-full" />
                </div>
                <span className="w-8 h-8 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-[#20709C] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#1C2D43]/85">
                <a
                  href={FOOTER_CONTENT.addressHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#20709C] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#20709C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{FOOTER_CONTENT.address}</span>
                </a>
                <a href={FOOTER_CONTENT.phoneHref} className="flex items-center gap-2.5 hover:text-[#20709C] transition-colors">
                  <Phone className="w-4 h-4 text-[#20709C] shrink-0" aria-hidden="true" />
                  <span>{FOOTER_CONTENT.phone}</span>
                </a>
                <a href={FOOTER_CONTENT.emailHref} className="flex items-center gap-2.5 hover:text-[#20709C] transition-colors">
                  <Mail className="w-4 h-4 text-[#20709C] shrink-0" aria-hidden="true" />
                  <span>{FOOTER_CONTENT.email}</span>
                </a>
              </div>
            </div>

            {/* Card 2: Campus Highlights Card (preserving existing images & items) */}
            <div className="lg:col-span-4 rounded-2xl border border-[#95D3E8] bg-[#FFFFFF]/70 p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(28,45,67,0.12)] flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className={`${styles.headingFont} text-base font-bold text-[#1C2D43]`}>
                    Campus Highlights
                  </h3>
                  <div className="w-10 h-0.5 bg-[#2EB0D7] mt-1.5 rounded-full" />
                </div>
                <span className="w-8 h-8 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-[#57752E] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-3">
                {FOOTER_CONTENT.recentHighlights.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-center gap-3 group"
                  >
                    <div className="relative w-14 h-12 rounded-xl overflow-hidden shrink-0 border border-[#95D3E8] bg-[#FFFFFF]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="56px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs sm:text-sm font-bold text-[#1C2D43] group-hover:text-[#20709C] transition-colors leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#20709C] flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-[#57752E]" aria-hidden="true" />
                        <span>{item.meta}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Dashed Horizontal Divider (matching reference) */}
          <div className="border-t border-dashed border-[#95D3E8] pt-8 pb-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {/* Column 1: Quick Links */}
              <div className="space-y-3.5">
                <div>
                  <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                    Quick Links
                  </h3>
                  <div className="w-8 h-0.5 bg-[#20709C] mt-1 rounded-full" />
                </div>
                <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                  {FOOTER_CONTENT.quickLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="hover:text-[#20709C] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: School & Campus */}
              <div className="space-y-3.5">
                <div>
                  <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                    School &amp; Campus
                  </h3>
                  <div className="w-8 h-0.5 bg-[#C3C431] mt-1 rounded-full" />
                </div>
                <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                  {FOOTER_CONTENT.campusLinks.slice(0, 4).map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="hover:text-[#20709C] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Student Life */}
              <div className="space-y-3.5">
                <div>
                  <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                    Student Life
                  </h3>
                  <div className="w-8 h-0.5 bg-[#2EB0D7] mt-1 rounded-full" />
                </div>
                <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                  <li>
                    <a href="#highlights" className="hover:text-[#20709C] transition-colors">
                      SAM Pillars
                    </a>
                  </li>
                  <li>
                    <a href="#school-gallery" className="hover:text-[#20709C] transition-colors">
                      School Gallery
                    </a>
                  </li>
                  <li>
                    <Link href="/transport" className="hover:text-[#20709C] transition-colors">
                      Transport
                    </Link>
                  </li>
                  <li>
                    <Link href="/sports" className="hover:text-[#20709C] transition-colors">
                      Sports
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: School Info */}
              <div className="space-y-3.5">
                <div>
                  <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                    School Info
                  </h3>
                  <div className="w-8 h-0.5 bg-[#57752E] mt-1 rounded-full" />
                </div>
                <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                  <li>
                    <Link href="/contact-us" className="hover:text-[#20709C] transition-colors">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/garden#admissions" className="hover:text-[#20709C] transition-colors">
                      Admissions
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:universal@sriaurobindomira.org?subject=Privacy%20Policy"
                      className="hover:text-[#20709C] transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:universal@sriaurobindomira.org?subject=Terms%20of%20Use"
                      className="hover:text-[#20709C] transition-colors"
                    >
                      Terms of Use
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scalloped Sky-Blue Copyright Wave Strip */}
        <div className="relative pt-4">
          <svg
            viewBox="0 0 1440 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-5 sm:h-7 text-[#95D3E8]/55 block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 18C45 34 90 34 135 18C180 2 225 2 270 18C315 34 360 34 405 18C450 2 495 2 540 18C585 34 630 34 675 18C720 2 765 2 810 18C855 34 900 34 945 18C990 2 1035 2 1080 18C1125 34 1170 34 1215 18C1260 2 1305 2 1350 18C1395 34 1420 28 1440 18V36H0V18Z"
              fill="currentColor"
            />
          </svg>
          <div className="bg-[#95D3E8]/55 py-3.5 px-4 text-center text-xs font-semibold text-[#1C2D43]">
            © {new Date().getFullYear()} {FOOTER_CONTENT.schoolName}. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
