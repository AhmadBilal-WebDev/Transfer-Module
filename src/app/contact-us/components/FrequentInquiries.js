import Link from 'next/link';
import { IoCalendarClearOutline, IoPersonOutline, IoTimeOutline, IoChevronForward } from 'react-icons/io5';
import { MdFlight } from 'react-icons/md';
import { playfair, inter } from '@/lib/fonts';
import styles from './FrequentInquiries.module.css';

const inquiries = [
  {
    title: 'How do I cancel my booking?',
    desktopSub: 'Free cancellation up to 24 hours before pickup',
    mobileSub: 'Free cancellation up to 24 hours before pickup',
    href: '/faqs',
    Icon: IoCalendarClearOutline,
  },
  {
    title: 'How do I contact my driver?',
    desktopSub: "Your driver's details are sent before pickup",
    mobileSub: "Your driver's details are sent before pickup",
    href: '/faqs',
    Icon: IoPersonOutline,
  },
  {
    title: 'What if my flight is delayed?',
    desktopSub: 'We track your flight and adjust your pickup',
    mobileSub: 'We track your flight and adjust your pickup',
    href: '/faqs',
    IconDesktop: IoTimeOutline,
    IconMobile: MdFlight,
  },
];

export default function FrequentInquiries() {
  return (
    <section
      className={`${styles.section} ${inter.className}`}
      aria-labelledby="frequent-inquiries-title"
    >
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDesktop}>QUICK ANSWERS</span>
            <span className={styles.eyebrowMobile}>QUICK ANSWERS</span>
          </p>
          <h2 id="frequent-inquiries-title" className={`${styles.title} ${playfair.className}`}>
            Need an answer right now?
          </h2>
          <p className={styles.leadDesktop}>
            These are the questions we're asked most often.
          </p>
          <p className={styles.leadMobile}>
            These are the questions we're asked most often.
          </p>
        </header>

        <ul className={styles.grid}>
          {inquiries.map((item) => {
            const DesktopIcon = item.Icon || item.IconDesktop;
            const MobileIcon = item.IconMobile || item.Icon || item.IconDesktop;
            return (
              <li key={item.title}>
                <Link href={item.href} className={styles.card}>
                  <span className={`${styles.icon} ${styles.iconDesktop}`} aria-hidden="true">
                    <DesktopIcon />
                  </span>
                  <span className={`${styles.icon} ${styles.iconMobile}`} aria-hidden="true">
                    <MobileIcon />
                  </span>
                  <div className={styles.copy}>
                    <p className={styles.cardTitle}>{item.title}</p>
                    <p className={styles.cardSubDesktop}>{item.desktopSub}</p>
                    <p className={styles.cardSubMobile}>{item.mobileSub}</p>
                  </div>
                  <IoChevronForward className={styles.chevron} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
