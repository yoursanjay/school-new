import Image from 'next/image';
import styles from './WhySamUniverse.module.css';

export default function CommunitySection() {
  return (
    <section
      id="community-section"
      className={styles.community}
      aria-labelledby="community-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.communityLayout}>
          <div className={styles.communityCopy} data-reveal-group>
            <p className={styles.eyebrowLight} data-reveal-item>
              06 / A COMMUNITY THAT INSPIRES
            </p>
            <h2 id="community-heading" className={styles.sectionHeadingLight} data-reveal-item>
              GROW
              <span>TOGETHER.</span>
            </h2>
            <p className={styles.bodyCopyLight} data-reveal-item>
              A school community is built in everyday moments: learning beside
              one another, sharing wonder, and showing care.
            </p>
            <p className={styles.communityAside} data-reveal-item>
              MANY VOICES. ONE SHARED SPACE.
            </p>
          </div>

          <div className={styles.communityMosaic} data-reveal-group>
            <figure className={styles.communityMainPhoto}>
              <div className={styles.photoWindow} data-image-reveal>
                <Image
                  src="/img/about/letter-trekking.webp"
                  alt="Students exploring a wooded trail together"
                  fill
                  sizes="(max-width: 800px) 88vw, 48vw"
                  className={styles.photo}
                  data-parallax
                />
              </div>
              <figcaption className={styles.photoCaption} data-reveal-item>
                EXPERIENCES SHARED
              </figcaption>
            </figure>
            <figure className={styles.communitySmallPhoto}>
              <div className={styles.photoWindow} data-image-reveal>
                <Image
                  src="/img/about/special-educators.webp"
                  alt="SAM educators gathered together on campus"
                  fill
                  sizes="(max-width: 800px) 65vw, 32vw"
                  className={styles.photo}
                  data-parallax
                />
              </div>
              <figcaption className={styles.photoCaption} data-reveal-item>
                EDUCATORS AT THE HEART
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
