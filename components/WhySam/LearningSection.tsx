import Image from 'next/image';
import styles from './WhySamUniverse.module.css';

const learningScenes = [
  {
    image: '/img/about/special-holistic.webp',
    alt: 'Students raising their hands during a classroom lesson',
    label: 'Curiosity in the classroom',
    size: 'main',
  },
  {
    image: '/img/about/letter-tech-lab.webp',
    alt: 'Students working at computers during a technology lesson',
    label: 'Learning with technology',
    size: 'sideTop',
  },
  {
    image: '/img/about/letter-reading.webp',
    alt: 'Students sharing a book outdoors',
    label: 'Ideas shared together',
    size: 'sideBottom',
  },
];

export default function LearningSection() {
  return (
    <section
      id="learning-section"
      className={styles.learning}
      aria-labelledby="learning-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.learningLayout}>
          <div className={styles.learningHeader} data-reveal-group>
            <p className={styles.eyebrow} data-reveal-item>
              02 / LEARNING WITHOUT LIMITS
            </p>
            <h2 id="learning-heading" className={styles.sectionHeading} data-reveal-item>
              LEARNING
              <span>WITHOUT LIMITS.</span>
            </h2>
            <p className={styles.bodyCopy} data-reveal-item>
              At SAM, learning extends beyond textbooks through academic
              exploration, creativity, collaboration, sports and meaningful
              experiences.
            </p>
            <p className={styles.sectionNote} data-reveal-item>
              A PLACE TO ASK, MAKE AND DISCOVER
            </p>
          </div>

          <div className={styles.learningGallery} data-reveal-group>
            {learningScenes.map((scene) => (
              <figure
                className={`${styles.learningPhoto} ${styles[`learningPhoto${scene.size[0].toUpperCase()}${scene.size.slice(1)}`]}`}
                key={scene.label}
              >
                <div className={styles.photoWindow} data-image-reveal>
                  <Image
                    src={scene.image}
                    alt={scene.alt}
                    fill
                    sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 35vw"
                    className={styles.photo}
                    data-parallax
                  />
                </div>
                <figcaption className={styles.photoCaption} data-reveal-item>
                  {scene.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
