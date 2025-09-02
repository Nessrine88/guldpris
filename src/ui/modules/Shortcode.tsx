import Hero from '@/app/components/Hero'
import { fetchProducts } from '@/lib/backend/client'
import { getProductsData } from '@/lib/getProductsData'
import { groupBy } from 'lodash'
import Modules from '.'
import { stegaClean } from '@sanity/client/stega'
import CollaboratorsSection from '@/app/CollaboratorsSection'
import SellGoldBars from '@/app/sell-gold/components/SellGoldBars'
import BuySilverPage from '@/app/buy-silver/page'
import GoldPrice from '@/app/gold-price/page'

export type ShortcodeType = Sanity.Module<'shortcode'> &
	Partial<{
		shortcode: string
		content: any
	}>

export default function Shortcode({
	shortcode,
	content,
}: Partial<{
	shortcode: string
	content: any
}>) {
	return <div>{content.msg || content.content}</div>
}

function roundToNearestTroyOunce(grams: number): string {
	const troyOunceInGrams = 31.1035

	const troyOunces = grams / troyOunceInGrams

	const troyOunceValues = [
		{ value: 1, label: '1oz' },
		{ value: 0.5, label: '1/2oz' },
		{ value: 0.25, label: '1/4oz' },
		{ value: 0.1, label: '1/10oz' },
	]

	let closest = troyOunceValues[0]

	for (const troyOunce of troyOunceValues) {
		if (
			Math.abs(troyOunces - troyOunce.value) <
			Math.abs(troyOunces - closest.value)
		) {
			closest = troyOunce
		}
	}

	return closest.label
}

export const expandShortcode = async (shortcode: string) => {
	// TODO: IMPLEMENT A CACHE HERE
	switch (shortcode) {
		case 'products overview': {
			const content = await getProductsData()

			for (let i = 0; i < content.data.products.length; i++) {
				const product = content.data.products[i]
				product.lowestPrice =
					Math.round(
						Math.min(product.nordiskGuldPrice, product.lowestCompetitorPrice) *
							100,
					) / 100
			}
			const { bars, coin } = groupBy(content.data.products, 'type')
			const weights = groupBy(coin, (item) => {
				// round weight in grams to nearest 1oz, 1/2 oz 1/4oz or 1/10oz
				const weight = item.weight
				item.formattedWeight = roundToNearestTroyOunce(weight)
				return item.formattedWeight
			})

			// format as html
			const htmlContent = (
				<div className="">
					<Hero />
				</div>
			)

			return { content: htmlContent }
		}
		case 'all products': {
			const content = await fetchProducts()
			const htmlContent = (
				<table className="min-w-full border-collapse border border-gray-300">
					<thead>
						<tr className="bg-gray-100">
							<th className="border p-2">ID</th>
							<th className="border p-2">Group ID</th>
							<th className="border p-2">Name</th>
							<th className="border p-2">Weight</th>
							<th className="border p-2">Weight Unit</th>
							<th className="border p-2">Type</th>
							<th className="border p-2">Title</th>
							<th className="border p-2">Listing Name</th>
							<th className="border p-2">Product Link</th>
						</tr>
					</thead>
					<tbody>
						{content.map((product) => {
							const product_listings =
								product.bar_listing || product.coin_listing
							return product_listings?.map((listing: any) => (
								<tr
									key={`${product.id}-${listing.id}`}
									className="hover:bg-gray-50"
								>
									<td className="border p-2">{product.id}</td>
									<td className="border p-2">{product.group_id}</td>
									<td className="border p-2">{product.name}</td>
									<td className="border p-2">{product.weight}</td>
									<td className="border p-2">{product.weight_unit}</td>
									<td className="border p-2">{product.type}</td>
									<td className="border p-2">{product.title}</td>
									<td className="border p-2">{listing.original_name}</td>
									<td className="border p-2">
										<a
											href={listing.product_page_link}
											target="_blank"
											rel="noopener noreferrer"
											className="text-blue-600 hover:underline"
										>
											{listing.product_page_link}
										</a>
									</td>
								</tr>
							))
						})}
					</tbody>
				</table>
			)
			return { content: htmlContent }
		}
		case 'collaborators': {
			const content = <CollaboratorsSection />
			return { content: content }
		}
		case 'goldPrice': {
			const content = <GoldPrice />
			return { content: content }
		}

		default:
			return { msg: 'unknown shortcode' }
	}
}

export const expandShortcodes = async (page: Sanity.Page) => {
	const shortcodes = page?.modules?.filter(
		(module) => module._type === 'shortcode',
	)

	const moduleShortcodes = page?.modules
		?.filter((module) => {
			if (module._type === 'creative-module') {
				return module.modules.some((innerModule: { subModules: any[] }) =>
					innerModule.subModules.some((submodule) => {
						return submodule._type === 'shortcode'
					}),
				)
			}
			return false
		})
		.map((module) => {
			return module.modules.filter((innerModule: { subModules: any[] }) =>
				innerModule.subModules.filter((submodule) => {
					return submodule._type === 'shortcode'
				}),
			)
		})
		.map((module) => {
			return module.map((innerModule: { subModules: any[] }) => {
				return innerModule.subModules
			})
		})

	const mergedShortcodes = [
		...(shortcodes || []),
		...(moduleShortcodes || []),
	].flat(2)

	if (mergedShortcodes?.length) {
		for (let i = 0; i < mergedShortcodes.length; i++) {
			const shortcode = mergedShortcodes[i]
			shortcode.content = await expandShortcode(stegaClean(shortcode.shortcode))
		}
	}
	return <Modules modules={page?.modules} />
}
