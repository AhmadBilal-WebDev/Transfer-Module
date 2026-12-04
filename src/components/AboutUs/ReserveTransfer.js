import Link from 'next/link';
import { IoStarOutline } from 'react-icons/io5';
import { playfair, inter } from '@/lib/fonts';
import styles from './ReserveTransfer.module.css';

export default function ReserveTransfer() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="reserve-transfer-title">
      <div className={styles.shell}>
        <div className={styles.card}>
          <span className={styles.starBadge} aria-hidden="true">
            <IoStarOutline />
          </span>

          <p className={styles.eyebrow}>TRAVEL WITH US</p>

          <h2 id="reserve-transfer-title" className={`${styles.title} ${playfair.className}`}>
            Your driver is one <br /> booking away.
          </h2>

          <p className={styles.leadDesktop}>
            Tell us where you're starting and where you're heading.<br /> We'll handle the rest.
          </p>

          <p className={styles.leadMobile}>
            Tell us where you're starting and where you're heading. We'll handle the rest.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.primaryBtn}>
              Book a transfer
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
            <Link href="/contact-us" className={styles.secondaryBtn}>
              Talk to our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
