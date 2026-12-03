"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Check,
  Clock3,
  MessageCircle,
  MapPin,
  Minus,
  Plus,
  Quote,
  Route,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import styles from "./TransportLanding.module.css";

const services = [
  {
    title: "GPS-Enabled Buses",
    detail: "GPS availability is pending school verification.",
    Icon: MapPin,
    pending: true,
    image: "/img/transport/bus-journey.webp",
    imageAlt: "School bus with students preparing for their journey",
    imagePosition: "left center",
    action: "Confirm Availability",
    href: "/contact-us",
  },
  {
    title: "Trained Drivers",
    detail: "Experienced drivers support a steady school journey.",
    Icon: UserRoundCheck,
    image: null,
    imageAlt: "",
    imagePosition: "center",
    visual: "driver",
    action: "Driver Safety",
    href: "#safety-title",
  },
  {
    title: "Attendant Support",
    detail: "A helping hand for students as they board and travel.",
    Icon: UsersRound,
    image: "/img/transport/students-uniform.jpg",
    imageAlt: "Students taking part in a supervised school activity",
    imagePosition: "center",
    action: "Know More",
    href: "#safety-title",
  },
  {
    title: "Safe Pick-up & Drop-off",
    detail: "Clear handovers help each journey begin and end smoothly.",
    Icon: ShieldCheck,
    image: null,
    imageAlt: "",
    imagePosition: "center",
    visual: "pickup",
    action: "View Guidance",
    href: "#boarding-title",
  },
];

const guidelines = [
  {
    title: "Punctuality",
    detail: "Bus services on time.",
    Icon: Clock3,
  },
  {
    title: "Bus Discipline",
    detail: "A safe and orderly ride.",
    Icon: ShieldCheck,
  },
  {
    title: "Parent Coordination",
    detail: "Stay informed always.",
    Icon: UsersRound,
  },
];

const safetyPoints = [
  "Verified Drivers",
  "Regular Vehicle Checks",
  "Student Supervision",
];

const journeyFeatures = [
  {
    title: "Planned Routes",
    detail: "Confirm current route coverage with the school.",
    Icon: Route,
  },
  {
    title: "Convenient Stops",
    detail: "Ask about stop availability in your area.",
    Icon: MapPin,
  },
  {
    title: "Comfortable Journeys",
    detail: "A comfortable journey for every student.",
    Icon: Bus,
  },
];

const boardingSteps = [
  {
    title: "Confirm your route",
    detail: "Check service availability and designated stops with the school before making arrangements.",
    Icon: MapPin,
  },
  {
    title: "Review pick-up details",
    detail: "Follow the pick-up and drop-off instructions shared for your child’s journey.",
    Icon: Clock3,
  },
  {
    title: "Share any changes",
    detail: "Contact the school if your child’s usual pick-up or drop-off arrangement changes.",
    Icon: MessageCircle,
  },
];

const transportFaqs = [
  {
    question: "Can I check whether transport serves my area?",
    answer: "Please contact the school to confirm current route coverage and stop availability for your area.",
  },
  {
    question: "Where can I confirm pick-up details?",
    answer: "The school can confirm the current pick-up and drop-off details for your child’s route.",
  },
  {
    question: "Are GPS-enabled buses available?",
    answer: "GPS availability is pending school verification. Contact the school for the latest confirmed information.",
  },
];

export default function TransportLanding() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (
      !page ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements = page.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => {
      element.classList.add(styles.revealPending);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page} ref={pageRef}>
      <section className={styles.hero} aria-labelledby="transport-hero-title">
        <div className={styles.heroShapeOne} aria-hidden="true" />
        <div className={styles.heroShapeTwo} aria-hidden="true" />
        <div className={styles.heroDotPattern} aria-hidden="true" />
        <div className={styles.heroSpark} aria-hidden="true" />
        <div className={styles.heroSchool} aria-hidden="true">
          <svg viewBox="0 0 280 150" fill="none">
            <path d="M34 67 140 13l106 54M48 61v75h184V61M82 136V91h42v45M147 87h24v23h-24zM190 87h24v23h-24zM147 119h24v17h-24zM190 119h24v17h-24z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
            <path d="M140 13v-9m-7 9h14M28 140h224M25 121v19m230-19v19M20 121h10m220 0h10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <circle cx="159" cy="71" r="8" stroke="currentColor" strokeWidth="5" />
            <path d="M159 63v8l5 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy} data-reveal>
            <p className={styles.heroEyebrow}>
              <Bus size={20} strokeWidth={2.2} aria-hidden="true" />
              School Transport
            </p>
            <h1 id="transport-hero-title" className={styles.heroTitle}>
              <span>Safe Journeys.</span>
              <br />
              <span className={styles.heroTitleAccent}>Brighter Futures.</span>
            </h1>
            <p className={styles.heroDescription}>
              Reliable and secure school transportation for every student.
            </p>
            <a className={styles.primaryButton} href="#transport-services">
              Explore Transport
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className={`${styles.heroMedia} ${styles.imageFrame}`} data-reveal>
            <Image
              src="/img/transport/bus-journey.webp"
              alt="Students boarding a Sri Aurobindo Mira Universal School bus"
              fill
              preload
              unoptimized
              sizes="(max-width: 760px) 100vw, 58vw"
              className={styles.photo}
            />
          </div>
        </div>
        <svg className={styles.heroWave} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 67C145 0 285 23 430 55c180 40 270 78 450 49 186-30 344-79 560-35v51H0z" fill="#C3C431" />
          <path d="M0 62C145 5 285 25 430 58c180 40 270 76 450 47 186-30 344-77 560-33v48H0z" fill="#2EB0D7" />
          <path d="M0 70C145 13 285 33 430 66c180 40 270 76 450 47 186-30 344-77 560-33v40H0z" fill="#1C2D43" />
        </svg>
      </section>

      <section
        id="transport-services"
        className={`${styles.section} ${styles.servicesSection}`}
        aria-labelledby="transport-services-title"
      >
        <div className={styles.servicesOrb} aria-hidden="true" />
        <div className={styles.servicesDots} aria-hidden="true" />
        <div className={styles.servicesJourney} aria-hidden="true">
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
            <path d="M-30 128C120 14 244 18 372 117s211 106 354 8 221-103 359-11 236 77 385-28" />
          </svg>
          <Bus className={styles.servicesTravelBus} size={48} strokeWidth={2} />
        </div>
        <div className={styles.container}>
          <div className={styles.sectionHeading} data-reveal>
            <p className={styles.servicesEyebrow}>
              <Bus size={20} strokeWidth={2.2} aria-hidden="true" />
              Care along the way
            </p>
            <h2 id="transport-services-title">
              Our Transport <span>Services</span>
            </h2>
            <p className={styles.servicesDescription}>
              Safe, reliable and comfortable transportation for every student.
            </p>
            <span className={styles.servicesAccent} aria-hidden="true" />
          </div>
          <div className={styles.serviceGrid}>
            {services.map(({ title, detail, Icon, pending, image, imageAlt, imagePosition, visual, action, href }) => (
              <article className={styles.serviceCard} key={title} data-reveal>
                <div className={styles.serviceVisual}>
                  {image ? (
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw"
                      className={styles.servicePhoto}
                      style={{ objectPosition: imagePosition }}
                    />
                  ) : (
                    <div
                      className={`${styles.serviceIllustration} ${visual === "pickup" ? styles.pickupIllustration : styles.driverIllustration}`}
                      aria-hidden="true"
                    >
                      {visual === "pickup" ? (
                        <>
                          <span className={styles.pickupRoute} />
                          <Bus className={styles.pickupBus} size={52} strokeWidth={1.6} />
                          <MapPin className={styles.pickupPin} size={34} strokeWidth={1.8} />
                        </>
                      ) : (
                        <>
                          <span className={styles.driverPortrait}>
                            <UserRoundCheck size={66} strokeWidth={1.4} />
                          </span>
                          <span className={styles.driverWheel}>
                            <Bus size={44} strokeWidth={1.5} />
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
                <span className={styles.serviceIconBadge}>
                  <Icon size={25} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className={styles.serviceContent}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {pending && <span className={styles.pendingLabel}>Pending verification</span>}
                  <Link className={styles.serviceLink} href={href}>
                    {action}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <svg
          className={styles.servicesWave}
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          data-reveal
        >
          <path d="M0 67C145 0 285 23 430 55c180 40 270 78 450 49 186-30 344-79 560-35v51H0z" fill="#C3C431" />
          <path d="M0 62C145 5 285 25 430 58c180 40 270 76 450 47 186-30 344-77 560-33v48H0z" fill="#2EB0D7" />
          <path d="M0 70C145 13 285 33 430 66c180 40 270 76 450 47 186-30 344-77 560-33v40H0z" fill="#1C2D43" />
        </svg>
      </section>

      <section
        className={`${styles.section} ${styles.safetySection}`}
        aria-labelledby="safety-title"
      >
        <div className={`${styles.container} ${styles.safetyPanel}`}>
          <div className={`${styles.safetyPhoto} ${styles.imageFrame}`} data-reveal>
            <Image
              src="/img/transport/students-uniform.jpg"
              alt="Students in school uniform taking part in a supervised school activity"
              fill
              sizes="(max-width: 760px) 100vw, 46vw"
              className={styles.photo}
            />
          </div>
          <div className={`${styles.featureCopy} ${styles.safetyCopy}`} data-reveal>
            <p className={styles.eyebrow}>Thoughtful care at every step</p>
            <h2 id="safety-title">Safety Comes First</h2>
            <p className={styles.bodyCopy}>
              Your child&apos;s safety is our top priority. We ensure secure and
              well-managed transportation services.
            </p>
            <ul className={styles.safetyList}>
              {safetyPoints.map((point) => (
                <li key={point}>
                  <span className={styles.checkIcon}>
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link className={styles.safetyLink} href="#guidelines-title">
              Explore Transport Guidelines
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.routeSection}`}
        aria-labelledby="smooth-ride-title"
      >
        <div className={`${styles.container} ${styles.routeShowcase}`}>
          <div className={`${styles.featureCopy} ${styles.routeHeading}`} data-reveal>
            <p className={styles.eyebrow}>Made for the everyday journey</p>
            <h2 id="smooth-ride-title">A Smooth Ride Every Day</h2>
            <p className={styles.bodyCopy}>
              Planned routes and convenient stops ensure a comfortable journey
              for every student.
            </p>
          </div>
          <ul
            className={styles.routeHighlights}
            aria-label="Journey planning highlights"
            data-reveal
          >
            {journeyFeatures.map(({ title, detail, Icon }) => (
              <li className={styles.routeHighlight} key={title}>
                <div className={styles.routeCardArt} aria-hidden="true">
                  <span className={styles.routeHighlightIcon}>
                    <Icon size={38} strokeWidth={1.7} />
                  </span>
                  <span className={styles.routeArtOrbit} />
                </div>
                <div className={styles.routeCardCopy}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.boardingSection}`}
        aria-labelledby="boarding-title"
      >
        <div className={`${styles.container} ${styles.storyLayout}`}>
          <div className={styles.storyCopy} data-reveal>
            <p className={styles.eyebrow}>A clear start to every journey</p>
            <h2 id="boarding-title">Boarding &amp; Handoff</h2>
            <ol className={styles.storyList}>
              {boardingSteps.map(({ title, detail, Icon }, index) => (
                <li className={styles.storyListItem} key={title} data-reveal>
                  <span className={styles.storyNumber}>0{index + 1}</span>
                  <span className={styles.storyIcon}>
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link className={styles.storyButton} href="/contact-us">
              Confirm Route Details
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className={`${styles.storyMedia} ${styles.boardingMedia} ${styles.imageFrame}`} data-reveal>
            <Image
              src="/img/transport/bus-journey.webp"
              alt="Students boarding a Sri Aurobindo Mira Universal School bus"
              fill
              unoptimized
              sizes="(max-width: 760px) 100vw, 48vw"
              className={styles.photo}
            />
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.guidelinesSection}`}
        aria-labelledby="guidelines-title"
      >
        <div className={`${styles.container} ${styles.storyLayout} ${styles.guidelinesLayout}`}>
          <div className={styles.storyCopy} data-reveal>
            <p className={styles.eyebrow}>A shared journey</p>
            <h2 id="guidelines-title">Transport Guidelines</h2>
            <div className={styles.guidelineRows}>
              {guidelines.map(({ title, detail, Icon }) => (
                <article className={styles.guidelineRow} key={title} data-reveal>
                  <span className={styles.guidelineIcon}>
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link className={styles.storyButton} href="#transport-faq-title">
              Read Transport FAQs
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div
            className={styles.guidelineCollage}
            role="group"
            aria-label="Students and school transport"
            data-reveal
          >
            <div className={`${styles.guidelineCollageMain} ${styles.imageFrame}`}>
              <Image
                src="/img/transport/students-uniform.jpg"
                alt="Students taking part in a supervised school activity"
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
                className={styles.photo}
              />
            </div>
            <div className={`${styles.guidelineCollageInset} ${styles.imageFrame}`}>
              <Image
                src="/img/transport/bus-journey.webp"
                alt="Students boarding a school bus"
                fill
                unoptimized
                sizes="(max-width: 760px) 60vw, 24vw"
                className={styles.photo}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.routeEnquirySection}`}
        aria-labelledby="route-enquiry-title"
      >
        <div className={`${styles.container} ${styles.routeEnquiryContent}`} data-reveal>
          <div className={styles.routeDecoration} aria-hidden="true">
            <svg viewBox="0 0 320 120" fill="none">
              <path
                d="M18 88C72 24 118 25 163 71s88 30 139-37"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="7 9"
              />
            </svg>
            <MapPin className={styles.routePinOne} size={27} strokeWidth={1.8} />
            <MapPin className={styles.routePinTwo} size={27} strokeWidth={1.8} />
          </div>
          <div>
            <p className={styles.eyebrow}>Planning your child’s journey?</p>
            <h2 id="route-enquiry-title">Check Routes &amp; Availability</h2>
            <p className={styles.bodyCopy}>
              Contact the school to confirm service coverage, stops, and current pick-up details.
            </p>
          </div>
          <Link className={styles.primaryButton} href="/contact-us">
            Ask the School
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.testimonialSection}`}
        aria-labelledby="testimonial-title"
      >
        <div className={styles.container}>
          <article className={styles.testimonialCard} data-reveal>
            <div className={styles.testimonialCopy}>
              <span className={styles.quoteMark} aria-hidden="true">
                <Quote size={38} strokeWidth={1.5} />
              </span>
              <p className={styles.eyebrow}>A family perspective</p>
              <h2 id="testimonial-title">What Parents Value</h2>
              <blockquote>
                Our child travels safely and reaches school on time. We truly
                appreciate the school&apos;s transport service.
              </blockquote>
            </div>
          </article>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.faqSection}`}
        aria-labelledby="transport-faq-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading} data-reveal>
            <p className={styles.eyebrow}>Helpful information for families</p>
            <h2 id="transport-faq-title">Transport FAQs</h2>
          </div>
          <div className={styles.faqList}>
            {transportFaqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const answerId = `transport-faq-answer-${index + 1}`;

              return (
                <article className={styles.faqItem} key={question} data-reveal>
                  <h3 className={styles.faqHeading}>
                    <button
                      className={styles.faqTrigger}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{question}</span>
                      <span className={styles.faqToggle} aria-hidden="true">
                        {isOpen ? (
                          <Minus size={22} strokeWidth={1.8} />
                        ) : (
                          <Plus size={22} strokeWidth={1.8} />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    className={`${styles.faqAnswer} ${isOpen ? styles.faqAnswerOpen : ""}`}
                    id={answerId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.faqAnswerContent}>
                      <p>{answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="transport-cta-title">
        <div className={`${styles.container} ${styles.ctaContent}`} data-reveal>
          <div className={styles.ctaCopy}>
            <p className={styles.eyebrow}>Here for your family</p>
            <h2 id="transport-cta-title">Every School Day, A Safe Journey</h2>
            <Link className={styles.primaryButton} href="/contact-us">
              Contact the School
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.ctaVisual} aria-hidden="true">
            <svg className={styles.ctaRoute} viewBox="0 0 360 200" fill="none">
              <path
                d="M24 148C84 148 72 52 142 52s58 96 126 96 56-46 68-86"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="7 9"
              />
            </svg>
            <span className={styles.ctaPin}>
              <MapPin size={42} strokeWidth={1.7} />
            </span>
            <span className={styles.ctaBus}>
              <Bus size={36} strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
