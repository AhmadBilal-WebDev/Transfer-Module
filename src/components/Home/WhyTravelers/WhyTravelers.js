'use client';

import Image from 'next/image';
import {
  FiClock,
  FiCreditCard,
  FiRefreshCw,
  FiZap,
  FiShield,
  FiHeadphones,
} from 'react-icons/fi';
import { playfair, inter } from '@/lib/fonts';
import styles from './WhyTravelers.module.css';

const FEATURES = [
  {
    title: 'Free Cancellation',
    text: 'Plans changed? Cancel up to 24 hours before pickup for a full refund.',
    icon: FiRefreshCw,
    featured: true,
  },
  {
    title: 'Secure Payment',
    text: 'Pay by card through a secure checkout, with a receipt for every trip.',
    icon: FiCreditCard,
  },
  {
    title: 'All-Inclusive Pricing',
    text: 'All taxes are included, so nothing is added at the end.',
    icon: FiZap,
  },
  {
    title: 'Easy Changes',
    text: 'Need a different time or pickup point? Update your booking from My Bookings.',
    icon: FiClock,
  },
  {
    title: 'Licensed & Insured',
    text: 'Every vehicle and driver is fully licensed and insured.',
    icon: FiShield,
  },
  {
    title: '24/7 Support',
    text: 'Our team is on hand day and night by phone, email or WhatsApp.',
    icon: FiHeadphones,
  },
];

export default function WhyTravelers() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="Why travelers choose Royalane">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.lead}>
            <p className={styles.eyebrow}>BOOK WITH CONFIDENCE</p>
            <h2 className={`${styles.title} ${playfair.className}`}>
              Reasons to ride with Royalane

            </h2>
            <p className={styles.subtitle}>
              Clear policies that protect your plans and your money.
            </p>

            <div className={styles.media}>
              <Image
                src="/updatedImages/whyTraveller.jpg"
                alt="Premium vehicle cabin interior"
                fill
                className={styles.mediaImage}
                sizes="(max-width: 991px) 100vw, 340px"
              />
              <div className={styles.mediaCaption}>
                <span className={styles.mediaIcon} aria-hidden="true">
                  <FiShield />
                </span>
                <p className={styles.mediaText}>
                  Licensed, insured, background-checked
                  <br />
                  drivers
                </p>
              </div>
            </div>
          </div>

          <div className={styles.cards}>
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className={`${styles.card} ${feature.featured ? styles.cardFeatured : ''}`}
                >
                  <span className={styles.cardIcon} aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className={`${styles.cardTitle} ${playfair.className}`}>
                    {feature.title}
                  </h3>
                  <p className={styles.cardText}>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
