import { IoFlashOutline, IoShieldCheckmarkOutline, IoLocationOutline } from 'react-icons/io5';
import { MdFlight } from 'react-icons/md';
import { playfair, inter } from '@/lib/fonts';
import Form from './Form';
import styles from './ContactInquiry.module.css';

export default function ContactInquiry() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="contact-inquiry-title">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <p className={styles.eyebrowDesktop}>SEND A MESSAGE</p>
            <p className={styles.eyebrowMobile}>
              <span className={styles.protocolIcon} aria-hidden="true">⚙</span>
              SEND A MESSAGE
            </p>

            <h2 id="contact-inquiry-title" className={`${styles.title} ${playfair.className}`}>
              Tell us how we can help
            </h2>

            <p className={styles.leadDesktop}>
              Fill in the form and a member of our team will get back to you as soon as possible.
            </p>
            <p className={styles.leadMobile}>
              Fill in the form and a member of our team will get back to you as soon as possible.
            </p>

            <div className={styles.responsePill}>
              <IoFlashOutline aria-hidden="true" />
              Average response time: 8 minutes
            </div>

            <div className={styles.mobileStats}>
              <div className={styles.statCard}>
                <IoFlashOutline aria-hidden="true" />
                <div>
                  <p className={styles.statLabel}>Head office</p>
                  <p className={styles.statSub}>693a Stratford Road, Birmingham B11 4DX, United Kingdom</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <IoShieldCheckmarkOutline aria-hidden="true" />
                <div>
                  <p className={styles.statLabel}>Opening hours</p>
                  <p className={styles.statSub}>Open 24 hours a day, 7 days a week</p>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoBlock}>
                <p className={styles.infoHeadingDesktop}>Head office</p>
                <p className={styles.infoHeadingMobile}>
                  <IoLocationOutline aria-hidden="true" />
                  Central Operations Desk
                </p>
                <p className={styles.infoText}>
                  693a Stratford Road, Birmingham B11 4DX, United Kingdom
                </p>
              </div>
              <div className={styles.infoBlock}>
                <p className={styles.infoHeadingDesktop}>Opening hours</p>
                <p className={styles.infoText}>
                  <MdFlight className={styles.inlineIcon} aria-hidden="true" />
                  Open 24 hours a day, 7 days a week
                </p>
              </div>
              <div className={`${styles.infoBlock} ${styles.hubsDesktop}`}>
                <p className={styles.infoHeadingDesktop}>Coverage</p>
                <p className={styles.infoText}>
                  United Kingdom · Saudi Arabia · United Arab Emirates · Western Europe
                </p>
              </div>
            </div>

            <div className={styles.trustRow}>
              <div className={styles.trustCard}>
                <IoShieldCheckmarkOutline aria-hidden="true" />
                <div>
                  <p className={styles.trustTitle}>Private and secure</p>
                  <p className={styles.trustText}>Your details are never shared</p>
                </div>
              </div>
              <div className={styles.trustCard}>
                <MdFlight aria-hidden="true" />
                <div>
                  <p className={styles.trustTitle}>Real replies</p>
                  <p className={styles.trustText}>From our team, not a bot</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formCol}>
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}
