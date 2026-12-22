import { pageRoute } from '@/components/routes'

const { Page, generateMetadata, generateStaticParams } = pageRoute('en')
export const dynamicParams = false
export { generateMetadata, generateStaticParams }
export default Page
