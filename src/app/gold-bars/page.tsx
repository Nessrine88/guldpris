import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { modulesQuery } from '@/lib/sanity/queries'
import processMetadata from '@/lib/processMetadata'
import { expandShortcodes } from '@/ui/modules/Shortcode'
import Modules from '@/ui/modules'
import LittleSideBar from '../components/LittleSideBar'

export default async function Page() {
	const page = await getPage()
	const expandedPage = expandShortcodes(page)

	// Split the modules array into three parts: the first module, the second module, and the rest
	const firstModule = page.modules?.slice(0, 1) // First module
	const remainingModules = page.modules?.slice(1) // Remaining modules

	return (
		<>
			<div className="md:section flex max-w-[1440px]">
				<div className="md:mt-20">
					<LittleSideBar />
				</div>

				<div>
					<div className="mt-16">
						<h1 className="ml-8 text-[32px] font-semibold leading-8 md:text-[42px] md:leading-10">
							Buy Gold: Compare prices here!
						</h1>
						<p className="mb-5 ml-8 mt-2 text-base font-normal text-[#7A7572] md:text-lg">
							Find cheap prices with Germany's No. 1 silver price comparison.
							Only certified precious metal dealers:
						</p>
						{firstModule && <Modules modules={firstModule} page={page} />}
					</div>
				</div>
			</div>

			{/* Render the remaining modules */}
			{remainingModules && <Modules modules={remainingModules} page={page} />}
		</>
	)
}

export async function generateMetadata() {
	const page = await getPage()
	return processMetadata(page)
}

async function getPage() {
	const page = await fetchSanity<Sanity.Page>(
		groq`*[_type == 'page' && metadata.slug.current == 'gold-bars'][0]{
      ...,
      modules[]{ ${modulesQuery} },
      metadata {
        ...,
        'ogimage': image.asset->url
      }
    }`,
		{
			tags: ['gold-bars'],
		},
	)

	if (!page)
		throw new Error(
			"Missing 'page' document with metadata.slug 'index' in Sanity Studio",
		)

	return page
}
