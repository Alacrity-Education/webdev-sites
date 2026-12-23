import { meta } from '@/site/lang'
import { Home } from '@/views/Home'

export const metadata = meta('ro', 'home', 'Manolo Arad: transport internațional, service și piese pentru camioane', 'Transport internațional de marfă, service pentru camioane și semiremorci și magazin de piese la Arad, din 1994. Telefon 0257 279 542.')

export default function Page() {
  return <Home lang="ro" />
}
