'use client';

import Image from 'next/image';
import { FaPlane } from 'react-icons/fa';
import { playfair, inter } from '@/lib/fonts';
import styles from './MeetGreet.module.css';

const STEPS = [
  {
    title: 'We track your flight',
    text: "Add your flight number when you book, and we'll adjust for any delay.",
  },
  {
    title: 'Your driver meets you inside',
    text: 'Look for your name at arrivals. Your driver will help with your bags.',
  },
  {
    title: 'Take your time',
    text: 'Passport control and baggage claim can be slow, so the first 60 minutes of waiting are free.',
  },
  {
    title: 'Ride straight to your stay',
    text: 'Head directly to your hotel, home or meeting.',
  },
];

export default function MeetGreet() {
  const handleBook = () => {
    if (typeof window === 'undefined') return;
    const target =
      document.getElementById('transfer-tab-pane') ||
      document.getElementById('searchTabs') ||
      document.getElementById('scrool');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="Meet and greet">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.mediaCol}>
            <div className={styles.mediaFrame}>
              <Image
                src="/updatedImages/homepagecar.png"
                alt="Guest boarding a chauffeur vehicle"
                fill
                className={styles.mediaImage}
                sizes="(max-width: 991px) 100vw, 44vw"
                priority={false}
              />

              <aside className={styles.statusCard} aria-label="Flight status">
                <span className={styles.statusIcon} aria-hidden="true">
                  <FaPlane />
                </span>
                <div className={styles.statusCopy}>
                  <p className={styles.statusLabel}>Flight status</p>
                  <p className={styles.statusValue}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    Flight status · Landed · Driver waiting
                  </p>
                </div>
              </aside>
            </div>
          </div>

          <div className={styles.contentCol}>
            <p className={styles.eyebrow}>AIRPORT ARRIVALS</p>

            <h2 className={`${styles.title} ${playfair.className}`}>
              Landed? Your driver is already waiting.
              {/* door, <em className={styles.titleEm}>handled.</em> */}
            </h2>

            <p className={styles.subtitle}>
              Here's what happens from the moment your plane touches down.
            </p>

            <ol className={styles.steps}>
              {STEPS.map((step, index) => (
                <li
                  key={`meet-greet-step-${index}`}
                  className={`${styles.step} ${index === 0 ? styles.stepActive : ''}`}
                >
                  <span className={styles.stepIndex} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className={styles.stepBody}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <button type="button" className={styles.cta} onClick={handleBook}>
              Book an airport pickup
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
