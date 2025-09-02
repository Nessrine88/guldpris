import { getSite } from '@/lib/sanity/queries'
import { cn } from '@/lib/utils'
import CTA from '@/ui/CTA'
import React from 'react'
import { v4 } from 'uuid'

export default async function Menu() {
	const { footerMenu } = await getSite()

	// todo: remove
	// multiply items with 6
	const originalItems = footerMenu?.items
	if (footerMenu && footerMenu.items) {
		for (let i = 0; i < 5; i++) {
			footerMenu.items = footerMenu.items.concat(originalItems ?? [])
		}
	}
	let formattedData: { header: Sanity.Link; items: Sanity.Link[] }[] = []

	for (let i = 0; i < (footerMenu?.items?.length ?? 0); i++) {
		const item = footerMenu?.items?.[i]
		if (i % 5 === 0) {
			formattedData.push({ header: item as Sanity.Link, items: [] })
		} else {
			formattedData[formattedData.length - 1].items.push(item as Sanity.Link)
		}
	}

	// right now we are assuming only links.
	return (
		<nav className="grid grid-cols-2 gap-x-10 gap-y-10 md:grid-cols-3 md:gap-x-20">
			{formattedData.map((item, index) => {
				if (index + 1 === formattedData.length / 2) {
					// halfway add a line
				}
				return (
					// todo fix key
					<React.Fragment key={`${item.header._key}_${index}`}>
						<div>
							<div className="mb-4">
								<CTA
									link={item.header}
									className={cn('hover:link font-bold')}
								/>
							</div>
							<ul>
								{item.items.map((link, key) => (
									<li key={`${link._key}_${key}`}>
										<CTA
											className={cn('hover:link text-xs text-canvas/50')}
											link={link}
										/>
									</li>
								))}
							</ul>
						</div>
						{index + 1 === formattedData.length / 2 ? (
							<div className="col-span-3 hidden w-full border-b border-canvas/20 md:block"></div>
						) : null}
					</React.Fragment>
				)
			})}
		</nav>
	)

	// return (
	// 	<nav className="grid-cols-3 grid-rows-10 gap-x-2 gap-y-1">
	// 		{footerMenu?.items?.map((item, index) => {
	// 			let dynamicClassNames = ''
	// 			if (index % 5 === 0) {
	// 				dynamicClassNames = 'bold mb-6'
	// 			}
	// 			switch (item._type) {
	// 				case 'link':
	// 					return (
	// 						<CTA
	// 							className={cn('hover:link', dynamicClassNames)}
	// 							link={item}
	// 							key={index}
	// 						/>
	// 					)

	// 				case 'link.list':
	// 					return (
	// 						<div className="space-y-2 text-left" key={index}>
	// 							<div className="technical text-xs">
	// 								<CTA link={item.link}>
	// 									{stegaClean(item.link?.label) || item.link.internal?.title}
	// 								</CTA>
	// 							</div>

	// 							<ul>
	// 								{item.links?.map((link, key) => (
	// 									<li key={key}>
	// 										<CTA
	// 											className={cn(
	// 												'inline-block py-px hover:underline',
	// 												link.external?.startsWith('http') && 'is-external',
	// 											)}
	// 											link={link}
	// 										/>
	// 									</li>
	// 								))}
	// 							</ul>
	// 						</div>
	// 					)

	// 				default:
	// 					return null
	// 			}
	// 		})}
	// 	</nav>
	// )
}
