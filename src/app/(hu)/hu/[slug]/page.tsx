import { pageRoute } from '@/components/routes'

const { Page, generateMetadata, generateStaticParams } = pageRoute('hu')
export const dynamicParams = false
export { generateMetadata, generateStaticParams }
export default Page
