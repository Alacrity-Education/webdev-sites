'use client'
import React from 'react'
import { DAYS, type DayHours, type Hours, isHoliday, openStatus, todayInWeek } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

const text = (h: DayHours) => (h ? h.map((x) => x.replace(/^0/, '')).join('–') : 'închis')

/** The college has closed between Christmas and the first days of January before, and announces it
 *  on its own site. In those weeks the usual hours are never shown as valid. */
const winter = (ymd: string) => ymd.slice(5) >= '12-24' || ymd.slice(5) <= '01-08'

export const OfficeHours: React.FC<{ secretariat: Hours; casierie: Hours }> = ({ secretariat, casierie }) => {
  const now = useNow()
  const unsure = now ? winter(now.ymd) && !!secretariat.week[todayInWeek(now, secretariat).row] && !isHoliday(now.ymd) : false
  const today = now ? todayInWeek(now, secretariat) : null
  const status = now && !unsure ? openStatus(now, secretariat) : null
  return (
    <div className="office">
      {now && (
        <p className="office-now">
          <span className={status?.open ? 'dot dot-open' : 'dot'} />
          {unsure ? (
            <>
              <strong>Program neconfirmat azi.</strong> În jurul sărbătorilor de iarnă sunați înainte: <a href="tel:+40241510098">0241 510 098</a>.
            </>
          ) : (
            <>
              <strong>Secretariat: {status!.label.toLowerCase()}</strong>
              {status!.detail && `, ${status!.detail}`}.
            </>
          )}
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th scope="col">Ziua</th>
            <th scope="col">Secretariat</th>
            <th scope="col">Casierie</th>
          </tr>
        </thead>
        <tbody>
          {DAYS.slice(0, 5).map((d, i) => {
            const here = !unsure && today?.row === i
            return (
              <tr data-today={(here && today.usual) || undefined} key={d}>
                <th scope="row">
                  {d}
                  {here && <span className="today"> ({today.note})</span>}
                </th>
                <td>{text(secretariat.week[i]!)}</td>
                <td>{text(casierie.week[i]!)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
