import Image from 'next/image';
import styles from './WhySamUniverse.module.css';

export default function CreativitySection() {
  return (
    <section
      id="feature-cards"
      className={styles.creativity}
      aria-labelledby="creativity-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.creativityLayout}>
          <div className={styles.creativityCopy} data-reveal-group>
            <p className={styles.eyebrow} data-reveal-item>
              05 / CREATIVITY IN ACTION
            </p>
            <h2 id="creativity-heading" className={styles.sectionHeading} data-reveal-item>
              MAKE ROOM
              <span>FOR IMAGINATION.</span>
            </h2>
            <p className={styles.bodyCopy} data-reveal-item>
              Creative learning is visible in the art studio and in students’
              hands-on exploration of the natural world.
            </p>
            <p className={styles.sectionNote} data-reveal-item>
              NOTICE · EXPERIMENT · CREATE
            </p>
          </div>

          <div className={styles.creativityGallery} data-reveal-group>
            <figure className={styles.creativityMain}>
              <div className={styles.photoWindow} data-image-reveal>
                <Image
                  src="/img/about/letter-art-studio.webp"
                  alt="Students painting and creating artwork together in the art studio"
                  fill
                  sizes="(max-width: 700px) 92vw, 55vw"
                  className={styles.photo}
                  data-parallax
                />
              </div>
              <figcaption className={styles.photoCaption} data-reveal-item>
                IDEAS TAKE SHAPE
              </figcaption>
            </figure>
            <figure className={styles.creativitySide}>
              <div className={styles.photoWindow} data-image-reveal>
                <Image
                  src="/img/about/letter-botany.webp"
                  alt="Students observing plants during an outdoor learning activity"
                  fill
                  sizes="(max-width: 700px) 72vw, 34vw"
                  className={styles.photo}
                  data-parallax
                />
              </div>
              <figcaption className={styles.photoCaption} data-reveal-item>
                LEARNING FROM NATURE
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
