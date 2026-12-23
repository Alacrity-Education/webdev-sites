import { PHONE, PHONE2 } from '@content/company'
import { photos } from '@content/photos'
import { Booking, Picture, Places, Tel, TimesGap } from '@/components/Bits'
import { Finder } from '@/components/Finder'

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <h1>Curse din Horezu și Râmnicu Vâlcea</h1>
          <p className="hero-intro">Traseele Obadă Trans și Transmontana, cu opririle și locurile de plecare. Pentru ora plecării, sunați.</p>
        </div>
        <p className="hero-phone"><Tel n={PHONE} /><br /><Tel n={PHONE2} /></p>
      </div>
      <div className="wrap hero-photo"><Picture photo={photos.fleet} sizes="(max-width: 1280px) 100vw, 1240px" eager /></div>
      <Finder>
        <TimesGap />
      </Finder>
      <section className="band">
        <div className="wrap section">
          <h2>De unde plecați</h2>
          <Places />
        </div>
      </section>
      <section className="wrap section two">
        <div>
          <h2>Rezervări</h2>
          <Booking />
        </div>
        <div>
          <h2>Reduceri</h2>
          <ul>
            <li>50% pentru copii până la 10 ani;</li>
            <li>50% pentru pensionari, pe baza cuponului și a cărții de identitate;</li>
            <li>10% pentru elevi și studenți, pe baza carnetului vizat.</li>
          </ul>
          <p>Confirmați reducerea când sunați. <a href="/rezervari#reduceri">Condițiile reducerilor</a></p>
        </div>
      </section>
      <section className="band">
        <div className="wrap section services">
          <div>
            <h2 className="ribbon">Service+ITP</h2>
            <p>Stație ITP și service auto în Horezu, str. General Magheru nr. 9. Program ITP: luni–vineri 08:00–20:00, sâmbătă 08:00–14:00. Sunați înainte la <Tel n={PHONE} />.</p>
            <p><a href="/service-itp">Acte, prețuri și mărci reparate</a></p>
          </div>
          <div>
            <h2 className="ribbon">Restaurant</h2>
            <p>Restaurantul Mioritza, Clubul-Cinema Mioritza și Pensiunea Mioritza, în centrul orașului Horezu, str. Tudor Vladimirescu nr. 65–67. Programul restaurantului: zilnic 07:30–23:00. Sunați înainte la <Tel n={PHONE} />.</p>
            <p><a href="/restaurant">Restaurant, evenimente și cazare</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
