'use client';

import Image from 'next/image';
import Link from 'next/link';
import { playfair, inter } from '@/lib/fonts';
import styles from './DepartureCTA.module.css';
import { FaArrowRight } from 'react-icons/fa';

export default function DepartureCTA() {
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
    <section className={`${styles.section} ${inter.className}`} aria-label="Ready when you are">
      <div className={styles.shell}>
        <div className={styles.banner}>
          <div className={styles.media}>
            <Image
              src="/updatedImages/nextTrip2.png"
              alt="Luxury private transfer vehicle on city road"
              fill
              className={styles.mediaImage}
              sizes="(max-width: 991px) 100vw, 504px"
              priority={false}
            />
            <div className={styles.mediaShade} aria-hidden="true" />
          </div>

          <div className={styles.content}>
            <p className={styles.badge}>READY WHEN YOU ARE</p>

            <h2 className={`${styles.title} ${playfair.className}`}>
              Where are you heading next?{' '}
              <em className={styles.titleEm}>We&apos;ll get you there.</em>
            </h2>

            <p className={styles.subtitle}>
              Enter your pickup and drop-off to see your price in seconds.
            </p>

            <div className={styles.actions}>
              <button type="button" className={styles.primaryBtn} onClick={handleBook}>
                Get my price
                <span aria-hidden="true">{" "}<FaArrowRight /></span>
              </button>
              <Link href="/contact-us" className={styles.secondaryBtn}>
                Corporate enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
