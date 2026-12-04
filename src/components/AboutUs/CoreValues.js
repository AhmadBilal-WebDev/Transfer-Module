import { IoTimeOutline, IoShieldCheckmarkOutline, IoAccessibilityOutline } from 'react-icons/io5';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { playfair, inter } from '@/lib/fonts';
import styles from './CoreValues.module.css';

const values = [
  {
    title: 'Reliability',
    desktopBody:
      'We plan every pickup around your flight, not the other way round.',
    mobileBody:
      'We plan every pickup around your flight, not the other way round.',
    link: 'Synchronized Flights',
    Icon: IoTimeOutline,
  },
  {
    title: 'Honesty',
    desktopBody:
      'The price you see is the price you pay. We never add charges after you book.',
    mobileBody:
      'The price you see is the price you pay. We never add charges after you book',
    link: 'All-Inclusive Fares',
    Icon: HiOutlineDocumentText,
  },
  {
    title: 'Safety',
    desktopBody:
      'Licensed, background-checked drivers and regularly serviced vehicles.',
    mobileBody:
      'Licensed, background-checked drivers and regularly serviced vehicles.',
    link: 'Inspected Fleets',
    Icon: IoShieldCheckmarkOutline,
  },
  {
    title: 'Care',
    desktopBody:
      'Child seats, wheelchair help and extra luggage space. Just ask when you book.',
    mobileBody:
      'Child seats, wheelchair help and extra luggage space. Just ask when you book.',
    link: 'Special Requests',
    Icon: IoAccessibilityOutline,
  },
];

export default function CoreValues() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="core-values-title">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Our Values</p>
          <h2 id="core-values-title" className={`${styles.title} ${playfair.className}`}>
            What we stand for
          </h2>
          <p className={styles.lead}>
            Four values guide every ride we arrange.
          </p>
        </header>

        <ul className={styles.grid}>
          {values.map(({ title, desktopBody, mobileBody, link, Icon }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <Icon />
              </span>
              <h3 className={`${styles.cardTitle} ${playfair.className}`}>{title}</h3>
              <p className={`${styles.cardBody} ${styles.cardBodyDesktop}`}>{desktopBody}</p>
              <p className={`${styles.cardBody} ${styles.cardBodyMobile}`}>{mobileBody}</p>
              <span className={styles.cardLink}>
                {link}
                <span aria-hidden="true"> →</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
