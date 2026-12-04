'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiHeadphones, FiPlus, FiMinus } from 'react-icons/fi';
import { playfair, inter } from '@/lib/fonts';
import styles from './ClientInquiries.module.css';

const FAQS = [
  {
    q: 'How far in advance can I book?',
    a: 'You can book months in advance or right up until shortly before your pickup, subject to vehicle availability.',
  },
  {
    q: 'What if my flight is delayed?',
    a: 'We track your flight and adjust your pickup time at no extra cost.',
  },
  {
    q: 'How do I cancel or change my booking?',
    a: 'Go to My Bookings. Cancellations made up to 24 hours before pickup are fully refunded.',
  },
  {
    q: 'Can I travel with a lot of luggage?',
    a: 'Yes, each vehicle shows how many suitcases it fits, so choose one that suits your bags.',
  },
  {
    q: 'How will I find my driver?',
    a: "You'll receive your driver's name and number before pickup. At airports, they'll wait at arrivals with a name sign.",
  },
  {
    q: 'Can I book a transfer for a group?',
    a: 'Yes. Choose a van or larger vehicle, or book more than one vehicle for bigger groups.',
  },
];

export default function ClientInquiries() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="Client inquiries">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <aside className={styles.lead}>
            <p className={styles.eyebrow}>GOOD TO KNOW</p>
            <h2 className={`${styles.title} ${playfair.className}`}>
              Got a question? <em className={styles.titleEm}>We&apos;ve got answers.</em>
            </h2>
            <p className={styles.subtitle}>
              Quick answers on bookings, pickups, delays and changes.
            </p>

            <div className={styles.supportCard}>
              <span className={styles.supportIcon} aria-hidden="true">
                <FiHeadphones />
              </span>
              <h3 className={`${styles.supportTitle} ${playfair.className}`}>
                Still need help?
              </h3>
              <p className={styles.supportText}>
                Talk to a real person, any time.
              </p>
              <Link href="/contact-us" className={styles.supportBtn}>
                Contact support
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </aside>

          <div className={styles.faqList} role="list">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <article
                  key={item.q}
                  className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className={styles.faqToggle}
                    aria-expanded={isOpen}
                    onClick={() => toggle(index)}
                  >
                    <span className={`${styles.faqQuestion} ${playfair.className}`}>
                      {item.q}
                    </span>
                    <span className={styles.faqIcon} aria-hidden="true">
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>

                  <div
                    className={styles.faqAnswerWrap}
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className={styles.faqAnswerInner}>
                      <p className={styles.faqAnswer}>{item.a}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
