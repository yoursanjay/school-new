import Image from 'next/image';
import styles from './WhySamUniverse.module.css';

const strengths = [
  {
    image: '/img/about/collage-child-flowers-bw.webp',
    alt: 'A student holding a handmade flower during a school activity',
    label: 'IMAGINATION',
  },
  {
    image: '/img/about/collage-classroom-hands-bw.webp',
    alt: 'Students raising their hands during a classroom discussion',
    label: 'CURIOSITY',
  },
  {
    image: '/img/about/collage-students-reading-bw.webp',
    alt: 'Students reading a book together outdoors',
    label: 'COLLABORATION',
  },
  {
    image: '/img/about/special-every-child.webp',
    alt: 'Young students observing a parrot during a school activity',
    label: 'DISCOVERY',
  },
];

export default function StrengthSection() {
  return (
    <section
      id="strength-section"
      className={styles.strength}
      aria-labelledby="strength-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.strengthLayout}>
          <div className={styles.strengthCopy} data-reveal-group>
            <p className={styles.eyebrow} data-reveal-item>
              03 / EVERY CHILD HAS A STRENGTH
            </p>
            <h2 id="strength-heading" className={styles.sectionHeading} data-reveal-item>
              EVERY CHILD
              <span>HAS A STRENGTH.</span>
            </h2>
            <p className={styles.bodyCopy} data-reveal-item>
              Every child brings unique interests, abilities and potential. SAM
              encourages students to discover their strengths and develop with
              confidence.
            </p>
            <a className={styles.textLink} href="#play-section" data-reveal-item>
              FIND YOUR WAY TO GROW <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.strengthCollage} aria-label="Students learning, creating, and exploring">
            {strengths.map((strength, index) => (
              <figure
                className={`${styles.strengthPhoto} ${styles[`strengthPhoto${index + 1}`]}`}
                key={strength.label}
              >
                <div className={styles.photoWindow} data-image-reveal>
                  <Image
                    src={strength.image}
                    alt={strength.alt}
                    fill
                    sizes="(max-width: 680px) 44vw, (max-width: 1000px) 28vw, 20vw"
                    className={styles.photo}
                    data-parallax
                  />
                </div>
                <figcaption className={styles.photoCaption}>
                  {strength.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
