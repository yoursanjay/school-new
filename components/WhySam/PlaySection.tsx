import Image from 'next/image';
import Link from 'next/link';
import styles from './WhySamUniverse.module.css';

const opportunities = [
  {
    image: '/img/about/letter-dance.webp',
    alt: 'Students moving together during a dance activity',
    title: 'Dance',
  },
  {
    image: '/img/about/letter-archery.webp',
    alt: 'Students practicing archery outdoors',
    title: 'Archery',
  },
  {
    image: '/img/about/letter-equestrian.webp',
    alt: 'A student riding a horse during an equestrian activity',
    title: 'Equestrian',
  },
];

export default function PlaySection() {
  return (
    <section
      id="play-section"
      className={styles.play}
      aria-labelledby="play-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.playHeader}>
          <div className={styles.playTitleBlock} data-reveal-group>
            <p className={styles.eyebrowLight} data-reveal-item>
              04 / MOVEMENT &amp; EXPRESSION
            </p>
            <h2 id="play-heading" className={styles.sectionHeadingLight} data-reveal-item>
              MOVE WITH
              <span>CONFIDENCE.</span>
            </h2>
          </div>
          <div className={styles.playAside} data-reveal-group>
            <p className={styles.bodyCopyLight} data-reveal-item>
              Dance, archery and equestrian activities offer students different
              ways to move, focus and express themselves.
            </p>
            <Link className={styles.playLink} href="#feature-cards" data-reveal-item>
              EXPLORE CREATIVE LEARNING
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className={styles.playGrid} data-reveal-group>
          {opportunities.map((item, index) => (
            <figure
              className={`${styles.playCard} ${styles[`playCard${index + 1}`]}`}
              key={item.title}
            >
              <div className={styles.photoWindow} data-image-reveal>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 680px) 90vw, (max-width: 1000px) 55vw, 40vw"
                  className={styles.photo}
                  data-parallax
                />
              </div>
              <figcaption className={styles.photoCaption}>
                <span>0{index + 1}</span>
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
