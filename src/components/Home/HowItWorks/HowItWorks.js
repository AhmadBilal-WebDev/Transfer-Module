'use client';

import { playfair, inter } from '@/lib/fonts';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Search',
    text: 'Enter your pickup, drop-off, date and time.',
    accent: true,
  },
  {
    num: '02',
    title: 'Compare',
    text: 'See every available vehicle and its price side by side.',
  },
  {
    num: '03',
    title: 'Confirm',
    text: 'Add passenger details and complete your booking.',
  },
  {
    num: '04',
    title: 'Ride',
    text: 'Meet your driver and enjoy the journey.',
  },
];

export default function HowItWorks() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="How Royalane works">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>HOW IT WORKS</p>
          <h2 className={`${styles.title} ${playfair.className}`}>Your booking, done in four steps</h2>
          <p className={styles.subtitle}>
            Booking takes about a minute.
          </p>
        </header>

        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.num} className={styles.step}>
              <div
                className={`${styles.badge} ${step.accent ? styles.badgeAccent : ''} ${playfair.className}`}
                aria-hidden="true"
              >
                {step.num}
              </div>
              <h3 className={`${styles.stepTitle} ${playfair.className}`}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
