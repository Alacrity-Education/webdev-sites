import { DAYS } from '@/site/dates'
import { BOX_OFFICE, intervalText } from '@/site/time'

export const Hours = () => (
  <table className="hours">
    <caption className="sr">Programul casei de bilete</caption>
    <tbody>
      {DAYS.map((d, i) => (
        <tr key={d} data-closed={!BOX_OFFICE[i] || undefined}>
          <th scope="row">{d}</th>
          <td>{BOX_OFFICE[i]?.map(intervalText).join(' și ') ?? 'închis'}</td>
        </tr>
      ))}
    </tbody>
  </table>
)
