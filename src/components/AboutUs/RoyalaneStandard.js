import Link from 'next/link';
import { FaCheck } from 'react-icons/fa6';
import { GoPerson } from 'react-icons/go';
import { PiSuitcaseRolling } from 'react-icons/pi';
import { IoTimeOutline } from 'react-icons/io5';
import { MdFlight } from 'react-icons/md';
import { playfair, inter } from '@/lib/fonts';
import styles from './RoyalaneStandard.module.css';

const features = [
  {
    title: 'Business travellers',
    desc: 'Reliable rides to meetings, hotels and airports',
    mobileTitle: 'Reliable rides to meetings, hotels and airports',
  },
  {
    title: 'Families',
    desc: 'Room for everyone, with child seats on request',
    mobileTitle: 'Room for everyone, with child seats on request',
  },
  {
    title: 'Groups',
    desc: 'Vans and larger vehicles that keep everyone together',
    mobileTitle: 'Vans and larger vehicles that keep everyone together',
  },
  {
    title: 'Event guests',
    desc: 'Planned pickups for weddings, conferences and celebrations',
    mobileTitle: 'Planned pickups for weddings, conferences and celebrations',
  },
  {
    title: 'Holidaymakers and pilgrims',
    desc: 'Calm, comfortable rides for trips that matter',
    mobileTitle: 'Calm, comfortable rides for trips that matter',
  },
  {
    title: 'Hotels and travel partners',
    desc: 'Dependable transfers for the guests you look after',
    mobileTitle: 'Dependable transfers for the guests you look after',
  },
];

export default function RoyalaneStandard() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-labelledby="royalane-standard-title">
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDesktop}>Who We Help</span>
              <span className={styles.eyebrowMobile}>Who We Help</span>
            </p>

            <h2 id="royalane-standard-title" className={`${styles.title} ${playfair.className}`}>
              Travellers we're proud to look after
            </h2>

            <p className={styles.lead}>
              Whoever you are and wherever you're going, there's a Royalane ride that fits.
            </p>

            <ul className={styles.features}>
              {features.map((item) => (
                <li key={item.title} className={styles.feature}>
                  <span className={styles.check} aria-hidden="true">
                    <FaCheck />
                  </span>
                  <div className={styles.featureCopy}>
                    <p className={styles.featureTitleDesktop}>{item.title}</p>
                    <p className={styles.featureTitleMobile}>{item.mobileTitle}</p>
                    <p className={styles.featureDesc}>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.mediaCol}>
            <div className={styles.quoteFrame}>
              <article className={styles.quoteCard}>
                <div className={styles.quoteTop}>
                  <span className={styles.quoteBadge}>
                    <span className={styles.quoteBadgeDesktop}>OUR GOAL</span>
                    <span className={styles.quoteBadgeMobile}>OUR GOAL</span>
                  </span>
                  <span className={styles.quoteStatusDesktop}>Booked in minutes</span>
                  <span className={styles.quoteStatusMobile}>Booked in minutes</span>
                </div>

                <h3 className={`${styles.quoteTitle} ${playfair.className}`}>
                  Make every transfer the easiest part of your trip.
                </h3>
                <p className={styles.quoteVehicle}>From the moment you book to the moment you arrive, we want every ride to feel simple.</p>

                <div className={styles.routeBox}>
                  <div className={styles.routeItem}>
                    <span className={`${styles.routeDot} ${styles.routeDotStart}`} aria-hidden="true" />
                    <div>
                      <p className={styles.routeNameDesktop}>Jeddah Airport (JED) Terminal 1</p>
                      <p className={styles.routeNameMobile}>Jeddah Int&apos;l Airport (JED)</p>
                    </div>
                  </div>
                  <div className={styles.routeItem}>
                    <span className={`${styles.routeDot} ${styles.routeDotEnd}`} aria-hidden="true" />
                    <div>
                      <p className={styles.routeName}>Makkah Clock Royal Tower Hotel</p>
                    </div>
                  </div>
                </div>

                <div className={styles.metaDesktop}>
                  <div className={styles.metaPills}>
                    <span><GoPerson aria-hidden="true" /> 4 Passengers</span>
                    <span><PiSuitcaseRolling aria-hidden="true" /> 4 Luggage</span>
                  </div>
                  <div className={styles.metaExtras}>
                    <span><IoTimeOutline aria-hidden="true" /> Met on time</span>
                    <span><MdFlight aria-hidden="true" /> Arrive relaxed</span>
                  </div>
                </div>

                <div className={styles.quoteFooterDesktop}>
                  <p className={`${styles.price} ${playfair.className}`}>GBP 50.26</p>
                  <Link href="/" className={styles.detailBtn}>
                    Book your transfer
                  </Link>
                </div>

                <div className={styles.quoteFooterMobile}>
                  <div className={styles.metaMobileCounts}>
                    <span><GoPerson aria-hidden="true" /> 4</span>
                    <span><PiSuitcaseRolling aria-hidden="true" /> 4</span>
                  </div>
                  <div className={styles.priceBlockMobile}>
                    <span className={styles.fixedFare}>Fixed Fare</span>
                    <p className={`${styles.priceMobile} ${playfair.className}`}>GBP £50.26</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
