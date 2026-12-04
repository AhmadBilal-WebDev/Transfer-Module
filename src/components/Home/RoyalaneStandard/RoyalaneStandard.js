'use client';

import { MdOutlineChildCare, MdOutlineLuggage } from 'react-icons/md';
import { HiOutlineSparkles } from 'react-icons/hi2';
import { playfair, inter } from '@/lib/fonts';
import styles from './RoyalaneStandard.module.css';

const CARDS = [
  {
    key: 'luggage',
    title: 'Help With Luggage',
    text: 'Your driver loads and unloads your bags for you.',
    icon: MdOutlineLuggage,
    featured: false,
  },
  {
    key: 'child-seats',
    title: 'Child Seats on Request',
    text: 'Travelling with little ones? Add a child seat when you book.',
    icon: MdOutlineChildCare,
    featured: true,
  },
  {
    key: 'clean-cabins',
    title: 'Clean, Quiet Cabins',
    text: 'Every car is cleaned before each ride.',
    icon: HiOutlineSparkles,
    featured: false,
  },
];

export default function RoyalaneStandard() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="The Royalane standard">
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>THE EXTRAS</p>
          <h2 className={`${styles.title} ${playfair.className}`}>Small touches that make a big difference</h2>
          <p className={styles.subtitle}>The details we take care of, so you don't have to.</p>
        </header>

        <div className={styles.cards}>
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.key}
                className={`${styles.card} ${card.featured ? styles.cardFeatured : ''}`}
              >
                <span className={styles.decor} aria-hidden="true" />
                <span className={styles.icon} aria-hidden="true">
                  <Icon />
                </span>
                <h3 className={`${styles.cardTitle} ${playfair.className}`}>{card.title}</h3>
                <p className={styles.cardText}>{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
