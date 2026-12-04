import Image from 'next/image';
import Link from 'next/link';
import styles from './WhySamUniverse.module.css';

export default function JourneySection() {
  return (
    <section
      id="journey-section"
      className={styles.journey}
      aria-labelledby="journey-heading"
    >
      <div className={styles.journeyVisual} aria-hidden="true">
        <Image
          src="/img/about/campus-entrance.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.journeyPhoto}
          data-parallax
        />
      </div>
      <div className={styles.journeyShade} aria-hidden="true" />
      <div className={styles.sectionShell}>
        <div className={styles.journeyInner} data-reveal-group>
          <p className={styles.eyebrowLight} data-reveal-item>
            07 / BEGIN HERE
          </p>
          <h2 id="journey-heading" className={styles.journeyHeading} data-reveal-item>
            EVERY CHILD HAS A UNIQUE STORY.
            <span>LET IT BEGIN AT SAM.</span>
          </h2>
          <p className={styles.bodyCopyLight} data-reveal-item>
            Discover a learning journey that encourages every child to explore,
            learn and grow.
          </p>
          <Link className={styles.journeyPrimary} href="/garden#admissions" data-reveal-item>
            EXPLORE ADMISSIONS <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
