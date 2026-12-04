import { MdPhoneInTalk, MdOutlineMail, MdChatBubbleOutline } from 'react-icons/md';
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { playfair, inter } from '@/lib/fonts';
import styles from './ContactChannels.module.css';

const channels = [
  {
    id: 'call',
    title: 'Call us',
    value: '+44 121 434 3738',
    href: 'tel:+441214343738',
    body: "Best for urgent help, last-minute changes or a ride that's already on its way.",
    cta: 'Call now',
    badge: '24/7 Tarmac Link',
    category: 'Direct Voice Dispatch',
    Icon: MdPhoneInTalk,
    CtaIcon: MdPhoneInTalk,
    primary: true,
  },
  {
    id: 'email',
    title: 'Email us',
    value: 'info@example.com',
    href: 'mailto:info@example.com',
    body: 'Best for booking questions, invoices, corporate accounts and group or event inquiries.',
    cta: 'Send an email',
    badge: '< 8 Min Turnaround',
    category: 'Corporate & Master Accounts',
    Icon: MdOutlineMail,
    CtaIcon: MdOutlineMail,
    primary: false,
  },
  {
    id: 'whatsapp',
    title: 'Chat on WhatsApp',
    value: '+44 7309 803307',
    href: 'https://wa.me/447309803307',
    body: 'Best for quick questions, live updates and sharing your pickup details on the go.',
    cta: 'Open WhatsApp',
    badge: 'Priority Protocol',
    category: 'WhatsApp Concierge Desk',
    Icon: MdChatBubbleOutline,
    CtaIcon: HiOutlinePaperAirplane,
    primary: false,
    external: true,
  },
];

export default function ContactChannels() {
  return (
    <section className={`${styles.section} ${inter.className}`} aria-label="Contact channels">
      <div className={styles.shell}>
        <ul className={styles.grid}>
          {channels.map((item) => {
            const Icon = item.Icon;
            const CtaIcon = item.CtaIcon;
            return (
              <li key={item.id} className={styles.card}>
                <div className={styles.cardDesktop}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className={`${styles.title} ${playfair.className}`}>{item.title}</h3>
                  <a
                    href={item.href}
                    className={styles.value}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.value}
                  </a>
                  <p className={styles.body}>{item.body}</p>
                  <a
                    href={item.href}
                    className={styles.cta}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.cta}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </div>

                <div className={styles.cardMobile}>
                  <div className={styles.mobileTop}>
                    <span className={styles.iconRound} aria-hidden="true">
                      <Icon />
                    </span>
                    <span className={styles.badge}>{item.badge}</span>
                  </div>
                  <p className={styles.category}>{item.category}</p>
                  <a
                    href={item.href}
                    className={`${styles.valueMobile} ${playfair.className}`}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.value}
                  </a>
                  <p className={styles.body}>{item.body}</p>
                  <a
                    href={item.href}
                    className={`${styles.ctaMobile} ${item.primary ? styles.ctaPrimary : ''}`}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <CtaIcon aria-hidden="true" />
                    {item.cta}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
