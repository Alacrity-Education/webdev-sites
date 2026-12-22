import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ContactPage } from '@/site/pages/Contact'

export const metadata = pageMeta(
  'ro',
  ROUTES.contact,
  'Contact',
  'Adresa, telefonul, e-mailul și programul biroului de bilete al Centrului Cultural Carei, strada Iuliu Maniu nr. 12–14.',
)

export default function Page() {
  return <ContactPage lang="ro" />
}
