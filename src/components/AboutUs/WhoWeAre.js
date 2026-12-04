import Image from 'next/image';
import { MdFlight, MdVerifiedUser } from 'react-icons/md';
import { IoLockClosedOutline } from 'react-icons/io5';
import { playfair, inter } from '@/lib/fonts';
import styles from './WhoWeAre.module.css';

const features = [
  {
    label: 'Professional drivers',
    Icon: MdFlight,
  },
  {
    label: 'Fixed, upfront prices',
    Icon: MdVerifiedUser,
  },
  {
    label: 'Every type of transfer',
    Icon: IoLockClosedOutline,
  },
];

export default function WhoWeAre() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="who-we-are-title">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>Our Story</p>

            <h2 id="who-we-are-title" className={`${styles.title} ${playfair.className}`}>
              From one simple idea to thousands of journeys
            </h2>

            <div className={styles.copy}>
              <p>
                Royalane was built on a simple promise: no traveller should ever be left waiting. We started because we saw too many journeys fall apart at the final step, with long taxi queues, unclear fares and drivers who never turned up.
              </p>
              <p>
                So we built a better way to travel. Today our professional drivers handle airport pickups, hotel transfers, city rides, group travel and event transport for thousands of travellers every year, each with a fixed price agreed before the journey begins.
              </p>
              <p>Thousands of journeys later, that same promise still drives everything we do.</p>
            </div>

            <ul className={styles.features}>
              {features.map(({ label, Icon }) => (
                <li key={label} className={styles.feature}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <Icon />
                  </span>
                  <span className={styles.featureLabel}>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.mediaCol}>
            <div className={styles.desktopMedia}>
              <div className={styles.mainShot}>
                <Image
                  src="/updatedImages/section2_img_2.png"
                  alt="Chauffeur meet and greet at the airport"
                  fill
                  className={styles.shotImage}
                  sizes="(max-width: 991px) 0px, 42vw"
                />
              </div>
              <div className={styles.insetShot}>
                <Image
                  src="/updatedImages/section2_img_1.png"
                  alt="Passenger in a premium chauffeur vehicle"
                  fill
                  className={styles.shotImage}
                  sizes="(max-width: 991px) 0px, 260px"
                />
              </div>
            </div>

            <div className={styles.mobileMedia}>
              <Image
                src="/updatedImages/section2_img_2.png"
                alt="Traveller greeted by chauffeur at arrivals"
                fill
                className={styles.mobileImage}
                sizes="(max-width: 991px) 100vw, 0px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
