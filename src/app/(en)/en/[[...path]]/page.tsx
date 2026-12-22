import { type Args, metadataOf, paramsOf, render } from '../../../routes'

export const dynamicParams = false
export const generateStaticParams = () => paramsOf('en')
export const generateMetadata = (args: Args) => metadataOf('en', args)
export default function Page(args: Args) {
  return render('en', args)
}
