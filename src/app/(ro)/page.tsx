import { RoutePage } from '@/site/components/Pages'
import { metadataFor } from '@/site/meta'
import type { Route } from '@/site/routes'
import { PATHS } from '@/site/strings'

const route: Route = { kind: 'home', path: PATHS.home }

export const generateMetadata = () => metadataFor(route, 'ro')

export default function Page() {
  return <RoutePage lang="ro" route={route} />
}
