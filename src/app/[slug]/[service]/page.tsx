import type { Metadata } from 'next'
import { ServicePage } from '@/components/ServicePage'
import { getServices, serviceHref } from '@/data/site'
import { metadataFor, SITE_NAME } from '@/utilities/siteMetadata'

/** One treatment: /chirurgie-estetica/rinoplastia, the same address as on the official website. */
type Args = { params: Promise<{ slug: string; service: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getServices()).groups.flatMap((g) => g.services.map((s) => ({ slug: g.slug, service: s.slug })))

const find = async ({ params }: Args) => {
  const { slug, service } = await params
  const group = (await getServices()).groups.find((g) => g.slug === slug)!
  return { group, service: group.services.find((s) => s.slug === service)! }
}

export default async function Page(args: Args) {
  return <ServicePage {...await find(args)} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { service } = await find(args)
  return metadataFor(serviceHref(service), `${service.title} | ${SITE_NAME}`, service.lead)
}
