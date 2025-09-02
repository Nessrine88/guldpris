import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { modulesQuery } from '@/lib/sanity/queries'
import Modules from '@/ui/modules'
import processMetadata from '@/lib/processMetadata'
import { expandShortcodes } from '@/ui/modules/Shortcode'
import PricesTableEuro from './components/PricesTableEuro'

// Default export: Page component
export default async function Page() {
	const page = await getPage()
	const expandedPage = expandShortcodes(page)

	// Split the modules array into two parts: the first module and the rest
	const firstModule = page.modules?.[0]
	const remainingModules = page.modules?.slice(1)

	return (
		<>
			{firstModule && <Modules modules={[firstModule]} page={page} />}

			{/* Render PricesTableEuro after the first module */}
			<PricesTableEuro />

			{/* Render the remaining modules */}
			{remainingModules && <Modules modules={remainingModules} page={page} />}
		</>
	)
}

// Generate metadata function
export async function generateMetadata() {
	const page = await getPage()
	return processMetadata(page)
}

// Helper function to fetch page data from Sanity
async function getPage() {
	const page = await fetchSanity<Sanity.Page>(
		groq`*[_type == 'page' && metadata.slug.current == 'sell-overview'][0]{
      ...,
      modules[]{ ${modulesQuery} },
      metadata {
        ...,
        'ogimage': image.asset->url
      }
    }`,
		{
			tags: ['sell-overview'],
		},
	)

	if (!page)
		throw new Error(
			"Missing 'page' document with metadata.slug 'index' in Sanity Studio",
		)

	return page
}
