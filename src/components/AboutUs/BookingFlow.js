import { IoLocationOutline, IoCarOutline, IoHappyOutline } from 'react-icons/io5';
import { MdFlight } from 'react-icons/md';
import { playfair, inter } from '@/lib/fonts';
import styles from './BookingFlow.module.css';

const steps = [
  {
    num: '01',
    title: 'Licence check',
    desktopBody:
      "Every driver holds a valid professional driving licence.",
    mobileBody:
      "Every driver holds a valid professional driving licence.",
    footer: 'VERIFIED LICENCE',
    Icon: IoLocationOutline,
  },
  {
    num: '02',
    title: 'Background check',
    desktopBody:
      "We check each driver's history before they join the team.",
    mobileBody:
      "We check each driver's history before they join the team.",
    footer: 'SAFETY FIRST',
    Icon: IoCarOutline,
  },
  {
    num: '03',
    title: 'Local knowledge',
    desktopBody:
      "Drivers know the airports, hotels and routes in their city.",
    mobileBody:
      "Drivers know the airports, hotels and routes in their city.",
    footer: 'KNOWS THE ROADS',
    Icon: MdFlight,
  },
  {
    num: '04',
    title: 'Ongoing review',
    desktopBody:
      "We review every driver's performance regularly, not just once.",
    mobileBody:
      "We review every driver's performance regularly, not just once.",
    footer: 'ALWAYS IMPROVING',
    Icon: IoHappyOutline,
  },
];

export default function BookingFlow() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="booking-flow-title">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Our Drivers</p>
          <h2 id="booking-flow-title" className={`${styles.title} ${playfair.className}`}>
            Every driver, carefully chosen
          </h2>
          <p className={styles.lead}>
            Here's what every Royalane driver goes through before their first ride.
          </p>
        </header>

        <ol className={styles.grid}>
          {steps.map(({ num, title, desktopBody, mobileBody, footer, Icon }) => (
            <li key={num} className={styles.card}>
              <div className={styles.cardDesktop}>
                <span className={`${styles.numCircle} ${playfair.className}`} aria-hidden="true">
                  {num}
                </span>
                <h3 className={`${styles.cardTitle} ${playfair.className}`}>{title}</h3>
                <p className={styles.cardBody}>{desktopBody}</p>
                <p className={styles.cardFooter}>
                  <Icon aria-hidden="true" />
                  {footer}
                </p>
              </div>

              <div className={styles.cardMobile}>
                <span className={`${styles.numPlain} ${playfair.className}`} aria-hidden="true">
                  {num}
                </span>
                <div className={styles.mobileCopy}>
                  <h3 className={`${styles.cardTitle} ${playfair.className}`}>{title}</h3>
                  <p className={styles.cardBody}>{mobileBody}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
