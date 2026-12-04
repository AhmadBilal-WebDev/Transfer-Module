'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Accordion } from '@mantine/core';
import { IoSearchOutline, IoCallOutline, IoChatbubbleEllipsesOutline, IoAdd } from 'react-icons/io5';
import { playfair, inter } from '@/lib/fonts';
import styles from './FaqsList.module.css';

const faqGroups = [
  {
    id: 'booking',
    label: 'Booking',
    items: [
      {
        id: 'b1',
        question: 'How do I book a transfer?',
        answer:
          'Enter your pickup and drop-off points, date and time, choose a vehicle, add passenger details and pay securely. Your confirmation arrives by email straight away.',
      },
      {
        id: 'b2',
        question: 'Which types of transfers do you offer?',
        answer:
          'Airport, hotel, city and intercity transfers, plus hourly hire, group travel and event transfers.',
      },
      {
        id: 'b3',
        question: 'How far in advance should I book?',
        answer:
          'We recommend booking at least 24 hours ahead. Short-notice bookings are possible, subject to availability.',
      },
      {
        id: 'b4',
        question: 'Can I book for someone else?',
        answer:
          "Yes. Just enter the passenger's name and mobile number so the driver can reach them directly.",
      },
      {
        id: 'b5',
        question: 'Which vehicles can I choose from?',
        answer:
          'Choose from saloons, executive cars, MPVs and minibuses. Each option shows how many passengers and bags it fits.',
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing & Payment',
    items: [
      {
        id: 'p1',
        question: 'Is the price I see the final price?',
        answer:
          'Yes. Taxes, tolls and standard waiting time are included. Extras are added only if you request them.',
      },
      {
        id: 'p2',
        question: 'Is the price per person or per vehicle?',
        answer:
          'Per vehicle, so the price stays the same however many passengers travel.',
      },
      {
        id: 'p3',
        question: 'Which payment methods do you accept?',
        answer:
          'All major debit and credit cards, Apple Pay and Google Pay.',
      },
      {
        id: 'p4',
        question: 'Is my payment secure?',
        answer:
          'Yes. Payments are encrypted and processed securely, and we never store your full card details.',
      },
    ],
  },
  {
    id: 'changes',
    label: 'Changes & Cancellations',
    items: [
      {
        id: 'c1',
        question: 'Can I cancel my booking?',
        answer:
          'Yes. Cancel free of charge up to 24 hours before pickup. Cancellations within 24 hours are non-refundable.',
      },
      {
        id: 'c2',
        question: 'Can I change my booking?',
        answer:
          'Yes. Update your date, time or pickup point up to 24 hours before travel, subject to availability. Any price difference is shown before you confirm.',
      },
      {
        id: 'c3',
        question: 'How do refunds work?',
        answer:
          'Refunds go back to your original payment method within 5–7 working days.',
      },
    ],
  },
  {
    id: 'pickup',
    label: 'Pickup & Travel',
    items: [
      {
        id: 'u1',
        question: 'Where will my driver meet me?',
        answer:
          'At airports, your driver waits in the arrivals hall with a name board. For all other pickups, they arrive at the address you entered.',
      },
      {
        id: 'u2',
        question: 'What if my flight is delayed?',
        answer:
          'We track your flight and adjust your pickup time automatically, at no extra cost.',
      },
      {
        id: 'u3',
        question: 'How long will the driver wait?',
        answer:
          'Up to 60 minutes free after landing at airports, and 15 minutes for other pickups. Waiting charges may apply after that.',
      },
      {
        id: 'u4',
        question: 'How do I contact my driver?',
        answer:
          "Your driver's name, phone number and vehicle details are sent to you by email and SMS before pickup.",
      },
      {
        id: 'u5',
        question: 'Are your drivers licensed and vetted?',
        answer:
          'Yes. Every driver is fully licensed, background-checked and trained to our service standards.',
      },
    ],
  },
  {
    id: 'luggage',
    label: 'Luggage & Extras',
    items: [
      {
        id: 'l1',
        question: 'How much luggage can I bring?',
        answer:
          'Each vehicle shows its luggage space when you book. As a guide, allow one large suitcase and one carry-on per passenger, and choose a larger vehicle if you need more room.',
      },
      {
        id: 'l2',
        question: 'Can I request a child seat or other extras?',
        answer:
          'Yes. Add child seats, booster seats or other extras during booking. Any cost is shown before you pay.',
      },
    ],
  },
];

const allItems = faqGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.id, categoryLabel: group.label })),
);

const categories = [
  { id: 'all', label: 'All Questions', count: allItems.length },
  ...faqGroups.map((group) => ({
    id: group.id,
    label: group.label,
    count: group.items.length,
  })),
];

export default function FaqsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqGroups
      .map((group) => {
        if (activeCategory !== 'all' && group.id !== activeCategory) {
          return null;
        }

        const items = group.items.filter((item) => {
          if (!query) return true;
          return (
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query)
          );
        });

        if (!items.length) return null;
        return { ...group, items };
      })
      .filter(Boolean);
  }, [activeCategory, searchQuery]);

  return (
    <div className={`${styles.page} ${inter.className}`}>
      <section className={styles.hero} aria-label="FAQs hero">
        <div className={styles.shell}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>FAQs</span>
          </nav>

          <p className={styles.eyebrow}>Help Center</p>
          <h1 className={`${styles.title} ${playfair.className}`}>
            Frequently asked questions.
          </h1>
          <p className={styles.lead}>
            Everything you need to know about airport transfers, pricing, drivers, and booking with
            Royalane.
          </p>

          <div className={styles.searchWrap}>
            <IoSearchOutline className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search for an answer (e.g. flight delay, luggage, cancellation)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search FAQs"
            />
          </div>
        </div>
      </section>

      <div className={styles.main}>
        <div className={styles.shell}>
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <div className={styles.categoriesCard}>
                <p className={styles.catHeading}>Categories</p>
                <ul className={styles.catList}>
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <button
                        type="button"
                        className={`${styles.catBtn} ${activeCategory === cat.id ? styles.catBtnActive : ''}`}
                        onClick={() => setActiveCategory(cat.id)}
                      >
                        <span>{cat.label}</span>
                        <span className={styles.catCount}>{cat.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.helpCard}>
                <p className={styles.helpEyebrow}>
                  <IoChatbubbleEllipsesOutline aria-hidden="true" />
                  24/7 Concierge
                </p>
                <h2 className={`${styles.helpTitle} ${playfair.className}`}>Still need help?</h2>
                <p className={styles.helpText}>
                  Our luxury dispatch and client managers are available around the clock to tailor
                  your itinerary.
                </p>
                <a href="tel:+441214343738" className={styles.helpPhone}>
                  <IoCallOutline aria-hidden="true" />
                  +44 121 434 3738
                </a>
              </div>
            </aside>

            <div className={styles.content}>
              <div className={styles.mobileCats} aria-label="FAQ categories">
                {categories.map((cat) => (
                  <button
                    key={`mobile-${cat.id}`}
                    type="button"
                    className={`${styles.mobileCatBtn} ${activeCategory === cat.id ? styles.mobileCatBtnActive : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label} ({cat.count})
                  </button>
                ))}
              </div>

              {visibleGroups.length === 0 ? (
                <div className={styles.empty}>No questions matched your search.</div>
              ) : activeCategory === 'all' ? (
                <section className={styles.group} aria-labelledby="faq-all">
                  <h2 id="faq-all" className={`${styles.groupTitle} ${playfair.className}`}>
                    <span className={styles.groupDot} aria-hidden="true" />
                    All Questions
                  </h2>
                  <Accordion
                    multiple
                    variant="separated"
                    className={styles.accordion}
                    chevron={
                      <span className={styles.plusIcon} aria-hidden="true">
                        <IoAdd />
                      </span>
                    }
                  >
                    {visibleGroups.flatMap((group) =>
                      group.items.map((item) => (
                        <Accordion.Item key={item.id} value={item.id}>
                          <Accordion.Control>{item.question}</Accordion.Control>
                          <Accordion.Panel>{item.answer}</Accordion.Panel>
                        </Accordion.Item>
                      )),
                    )}
                  </Accordion>
                </section>
              ) : (
                visibleGroups.map((group) => (
                  <section key={group.id} className={styles.group} aria-labelledby={`faq-${group.id}`}>
                    <h2 id={`faq-${group.id}`} className={`${styles.groupTitle} ${playfair.className}`}>
                      <span className={styles.groupDot} aria-hidden="true" />
                      {group.label}
                    </h2>
                    <Accordion
                      multiple
                      variant="separated"
                      className={styles.accordion}
                      chevron={
                        <span className={styles.plusIcon} aria-hidden="true">
                          <IoAdd />
                        </span>
                      }
                    >
                      {group.items.map((item) => (
                        <Accordion.Item key={item.id} value={item.id}>
                          <Accordion.Control>{item.question}</Accordion.Control>
                          <Accordion.Panel>{item.answer}</Accordion.Panel>
                        </Accordion.Item>
                      ))}
                    </Accordion>
                  </section>
                ))
              )}

              <div className={styles.mobileHelp}>
                <span className={styles.mobileHelpText}>Immediate assistance.</span>
                <a href="tel:+441214343738" className={styles.mobileHelpBtn}>
                  Call
                </a>
              </div>
            </div>
          </div>

          <div className={styles.cta}>
            <h2 className={`${styles.ctaTitle} ${playfair.className}`}>Didn&apos;t find your answer?</h2>
            <p className={styles.ctaText}>
              Reach our team at any hour for help with bookings, changes or anything about your transfer.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contact-us" className={styles.ctaPrimary}>
                Contact us
              </Link>
              <a href="tel:+441214343738" className={styles.ctaSecondary}>
                <IoCallOutline aria-hidden="true" />
                Call +44 121 434 3738
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
