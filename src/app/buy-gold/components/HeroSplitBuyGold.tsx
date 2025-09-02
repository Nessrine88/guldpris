import React from 'react'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Img from '@/ui/Img'
import { urlFor } from '@/lib/sanity/urlFor'

interface GuideItem {
	title: string
	link: string
}

interface SanityImageObject {
	asset: {
		_ref: string
		_type: string
	}
}

interface HeroSplitBuyGoldProps {
	title: string
	subtitle: string
	description: string
	guideItems: GuideItem[]
	imageUrl?: SanityImageObject // Updated type to match expected prop
}

const HeroSplitBuyGold: React.FC<HeroSplitBuyGoldProps> = ({
	title,
	subtitle,
	description,
	guideItems,
	imageUrl,
}) => {
	return (
		<section className="w-full bg-[#f8f8f8] py-12 md:py-16 lg:py-20">
			<div className="section mx-auto px-4 md:px-10">
				<div className="flex flex-col items-center gap-8 md:flex-row md:gap-12 lg:gap-16">
					{/* Left side - Image */}
					<div className="w-full md:w-1/2">
						<div className="overflow-hidden rounded-lg">
							<Img
								image={imageUrl}
								imageWidth={400}
								className="h-full w-full object-contain"
							/>
						</div>
					</div>

					{/* Right side - Content */}
					<div className="w-full md:w-1/2">
						<div className="space-y-6">
							<div>
								<p className="mb-2 text-sm font-bold uppercase leading-[56px] tracking-wide text-gold md:text-base">
									{subtitle}
								</p>
								<h2 className="text-[26px] font-semibold leading-[56px] text-[#1E1E1E] md:text-5xl">
									{title}
								</h2>
							</div>

							<p className="text-base leading-[24px] md:text-[20px] md:leading-6 md:text-[#202020]">
								{description}
							</p>

							<div className="space-y-10 pt-4">
								{guideItems.map((item, index) => {
									const validLink = item.link
										? urlFor({ asset: { _ref: item.link } }).url()
										: '#'
									return (
										<div
											key={index}
											className="border-b border-[#181515] pb-4 last:border-0"
										>
											<Link
												href={validLink}
												className="group flex items-center justify-between text-sm font-normal transition-colors hover:text-gold md:text-base"
											>
												<div className="flex items-center">
													<ChevronRight className="mr-5 h-5 w-5 text-[#150F01]" />
													<span className="font-medium">{item.title}</span>
												</div>
												<ChevronRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
											</Link>
										</div>
									)
								})}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default HeroSplitBuyGold
