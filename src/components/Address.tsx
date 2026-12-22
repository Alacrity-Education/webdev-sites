import { getSite } from '@/data'

export const Address = () => {
  const { building, street, city } = getSite().contact
  return <address>{building}<br />{street}<br />{city}</address>
}
