import Image from 'next/image';
import styles from './WhySamUniverse.module.css';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className={styles.hero}
      aria-labelledby="why-sam-heading"
      data-hero
    >
      <div className={styles.heroVisual} data-hero-image>
        <Image
          src="/img/about/letter-campus-aerial.webp"
          alt="Aerial view of the Sri Aurobindo Mira Universal School campus and athletics field"
          fill
          preload
          sizes="100vw"
          className={styles.heroPhoto}
          data-parallax
        />
      </div>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.heroEyebrow} data-hero-item>
            SRI AUROBINDO MIRA UNIVERSAL SCHOOL
          </p>
          <h1 id="why-sam-heading" className={styles.heroTitle}>
            <span data-hero-item>A PLACE TO LEARN.</span>
            <span data-hero-item>A WORLD TO GROW.</span>
          </h1>
          <p className={styles.heroSubhead} data-hero-item>
            Discover a learning environment where curiosity, creativity,
            confidence and character grow together.
          </p>
          <a
            className={styles.heroLink}
            href="#learning-section"
            data-hero-item
          >
            DISCOVER THE EXPERIENCE
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className={styles.heroFoot} aria-hidden="true">
        <span>MADURAI · TAMIL NADU</span>
        <span>01 / 07</span>
      </div>
    </section>
  );
}
