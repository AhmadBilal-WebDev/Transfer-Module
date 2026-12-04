'use client';

import Image from 'next/image';
import { FiClock } from 'react-icons/fi';
import { playfair, inter } from '@/lib/fonts';
import styles from './TransferServices.module.css';

const SERVICES = [
  {
    key: 'airport',
    badge: 'MOST BOOKED',
    title: 'Airport Transfers',
    text: "Arriving or departing, we'll get you between the airport and your hotel, home or office.",
    image: '/updatedImages/everJornary.png',
    variant: 'hero',
  },
  {
    key: 'city',
    badge: 'CITY & INTERCITY',
    title: 'City & Intercity Rides',
    text: 'Quick trips across town or private journeys between cities.',
    image: '/updatedImages/cityRide.png',
    variant: 'image',
  },
  {
    key: 'hotel',
    badge: 'HOTEL',
    title: 'Hotel Transfers & Chauffeur',
    text: 'Rides between hotels and any destination, or a driver by the hour.',
    variant: 'gradient',
  },
];

export default function TransferServices() {
  const handleLearnMore = () => {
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
    <section className={`${styles.section} ${inter.className}`} aria-label="Our transfer services">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>OUR TRANSFERS</p>
          <h2 className={`${styles.title} ${playfair.className}`}>
            A transfer for every part of your trip
          </h2>
          <p className={styles.subtitle}>
            Pick the transfer that matches your plans.
          </p>
        </header>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <article
              key={service.key}
              className={`${styles.card} ${styles[`card_${service.variant}`]}`}
            >
              {service.image && (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className={styles.cardImage}
                  sizes={
                    service.variant === 'hero'
                      ? '(max-width: 991px) 100vw, 55vw'
                      : '(max-width: 991px) 100vw, 40vw'
                  }
                />
              )}

              {service.variant === 'gradient' && (
                <div className={styles.decor} aria-hidden="true">
                  <span className={styles.decorRing} />
                  <span className={styles.decorRing} />
                  <span className={styles.decorClock}>
                    <FiClock />
                  </span>
                </div>
              )}

              <div className={styles.cardOverlay} />

              <div className={styles.cardContent}>
                <span className={styles.badge}>{service.badge}</span>
                <h3 className={`${styles.cardTitle} ${playfair.className}`}>
                  {service.title}
                </h3>
                <p className={styles.cardText}>{service.text}</p>
                <button type="button" className={styles.cta} onClick={handleLearnMore}>
                  Learn more
                  <span aria-hidden="true"> →</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
