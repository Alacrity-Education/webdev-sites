import Link from 'next/link'
import React from 'react'
import { BOOKING, EMAIL, NAV, OFFICIAL, PHONE, ROUTES, SITE_NAME, type Lang } from '../i18n'
import { Mark } from './Mark'

export function Footer({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <footer className="foot">
      {/* The gable of the 1907 theatre, simplified. */}
      <svg aria-hidden="true" className="gable" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1440 200">
        <path d="M0 200V186H236L262 150H430V96C430 88 436 84 444 84V78C444 66 476 66 476 78V84C484 84 490 88 490 96V108C528 106 556 96 566 76V66C566 58 571 54 578 54V48C578 34 612 34 612 48V54C619 54 624 58 624 66V70C640 28 676 6 720 6C764 6 800 28 816 70V66C816 58 821 54 828 54V48C828 34 862 34 862 48V54C869 54 874 58 874 66V76C884 96 912 106 950 108V96C950 88 956 84 964 84V78C964 66 996 66 996 78V84C1004 84 1010 88 1010 96V150H1178L1204 186H1440V200Z" />
        <g className="gable-cut">
          <path d="M688 172V118C688 106 696 98 703 98C710 98 716 106 716 118V172ZM724 172V118C724 106 730 98 737 98C744 98 752 106 752 118V172Z" />
          <path d="M656 176V124C656 86 684 62 720 62C756 62 784 86 784 124V176" fill="none" strokeWidth="5" />
          <path d="M674 46C686 32 702 25 720 25C738 25 754 32 766 46" fill="none" strokeWidth="5" />
          <path d="M526 130H586L574 176H538ZM854 130H914L902 176H866Z" fill="none" strokeWidth="4" />
        </g>
      </svg>
      <div className="foot-in">
        <div className="wrap foot-grid">
          <div>
            <Mark size={64} />
            <p className="foot-name">{SITE_NAME[lang]}</p>
            <p>
              {ro ? 'Strada Iuliu Maniu nr. 12–14' : 'Iuliu Maniu utca 12–14. szám'}
              <br />
              {ro ? 'Carei, județul Satu Mare' : 'Nagykároly, Szatmár megye'}
            </p>
          </div>
          <nav aria-label={ro ? 'Pagini' : 'Oldalak'}>
            <ul>
              {NAV.map(({ key, label }) => (
                <li key={key}>
                  <Link href={ROUTES[key][lang]}>{label[lang]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <dl className="foot-dl">
            <dt>{ro ? 'Telefon' : 'Telefon'}</dt>
            <dd>
              <a href={PHONE.href}>{PHONE.label}</a>
            </dd>
            <dt>{ro ? 'Programări pentru grupuri' : 'Csoportok bejelentkezése'}</dt>
            <dd>
              <a href={BOOKING.href}>{BOOKING.label}</a>
            </dd>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </dl>
        </div>
        <div className="wrap foot-note">
          <p>
            {ro
              ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
              : 'Az Alacrity által készített redesign-javaslat. Nem hivatalos oldal; a hivatalos oldal: '}
            <a href={OFFICIAL}>www.culturacarei.ro</a>
          </p>
          <p>
            <Link href={ROUTES.notice[lang]}>
              {ro ? 'Despre această propunere și datele tale' : 'A javaslatról és az adatkezelésről'}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
