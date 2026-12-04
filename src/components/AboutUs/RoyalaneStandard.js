import { FaCheck } from 'react-icons/fa6';
import { playfair, inter } from '@/lib/fonts';
import styles from './RoyalaneStandard.module.css';

const features = [
  {
    title: 'Business travellers',
    desc: 'Reliable rides to meetings, hotels and airports',
  },
  {
    title: 'Families',
    desc: 'Room for everyone, with child seats on request',
  },
  {
    title: 'Groups',
    desc: 'Vans and larger vehicles that keep everyone together',
  },
  {
    title: 'Event guests',
    desc: 'Planned pickups for weddings, conferences and celebrations',
  },
  {
    title: 'Holidaymakers and pilgrims',
    desc: 'Calm, comfortable rides for trips that matter',
  },
  {
    title: 'Hotels and travel partners',
    desc: 'Dependable transfers for the guests you look after',
  },
];

export default function RoyalaneStandard() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="royalane-standard-title">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Who We Help</p>

          <h2 id="royalane-standard-title" className={`${styles.title} ${playfair.className}`}>
            Travellers we&apos;re proud to look after
          </h2>

          <p className={styles.lead}>
            Whoever you are and wherever you&apos;re going, there&apos;s a Royalane ride that fits.
          </p>
        </header>

        <ul className={styles.features}>
          {features.map((item) => (
            <li key={item.title} className={styles.feature}>
              <span className={styles.check} aria-hidden="true">
                <FaCheck />
              </span>
              <div className={styles.featureCopy}>
                <p className={styles.featureTitle}>{item.title}</p>
                <p className={styles.featureDesc}>{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
