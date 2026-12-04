'use client'

import React, { useEffect, useState } from 'react'
import { FiShield } from 'react-icons/fi'
import styles from './search.module.css'
import { inter, playfair } from '@/lib/fonts'

export default function HeroIntro() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 80)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className={`${styles.heroIntro} ${inter.className} ${visible ? styles.heroIntroVisible : ''}`}>
      <p className={styles.heroBadge}>
        <FiShield className={styles.heroBadgeIcon} aria-hidden="true" />
        <span>Fixed prices · Meet &amp; greet included</span>
      </p>

      <h1 className={`${styles.heroTitle} ${playfair.className}`}>
        <span className={styles.heroTitleLine}>From airport pickups <br /> to city journeys, every<span className={styles.heroTitleEm}> transfer covered.</span></span>

      </h1>

      <p className={styles.heroSubtitle}>
        Private transfers for solo travellers, families and groups, with professional drivers and instant confirmation.
      </p>
    </div>
  )
}
