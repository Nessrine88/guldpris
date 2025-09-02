'use client'
import { RxArrowTopRight } from 'react-icons/rx'
import { Carousel, CarouselContent, CarouselItem } from '@/ui/carousel'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/urlFor'

interface Article {
	_id?: string
	title: string
	description: string
	image:
		| {
				asset?: {
					_ref: string
				}
		  }
		| string
	link: string
}

interface HelpfulLinksProps {
	articles: Article[]
}

export default function HelpfulLinks({ articles }: HelpfulLinksProps) {
	const [slidesInView, setSlidesInView] = useState(4)

	useEffect(() => {
		const updateSlidesInView = () => {
			if (window.innerWidth < 640) {
				setSlidesInView(1)
			} else if (window.innerWidth < 1024) {
				setSlidesInView(2)
			} else {
				setSlidesInView(4)
			}
		}

		updateSlidesInView()
		window.addEventListener('resize', updateSlidesInView)
		return () => window.removeEventListener('resize', updateSlidesInView)
	}, [])

	return (
		<section className="section">
			<h2 className="mb-8 text-2xl font-bold md:text-3xl">
				Buy Gold: Other Helpful Links
			</h2>

			<Carousel
				opts={{
					align: 'start',
					loop: true,
					slidesToScroll: 1,
				}}
				hideDots={true}
				className="w-full"
			>
				<CarouselContent className="-ml-2 md:-ml-4">
					{articles.map((article, index) => {
						const uniqueKey = article._id || `${article.title}-${index}`

						return (
							<CarouselItem
								key={uniqueKey}
								className={`pl-2 md:pl-4 ${
									slidesInView === 4
										? 'basis-1/4 md:basis-1/4' // Ensures same size on tablet
										: slidesInView === 3
											? 'basis-1/2 md:basis-1/3' // Adjusts for tablets
											: 'basis-[85%] md:basis-2/3' // Adjusts for tablets
								}`}
							>
								<div className="overflow-hidden rounded-lg bg-white">
									<div className="relative aspect-[4/3]">
										<Image
											src={
												typeof article.image === 'string'
													? article.image
													: article.image?.asset?._ref
														? (urlFor({
																asset: { _ref: article.image.asset._ref },
															}).url() ?? '/coin.png')
														: '/coin.png'
											}
											alt={article.title}
											layout="fill"
											objectFit="cover"
											className="rounded-lg"
										/>
									</div>

									<div className="p-x-3 min-h-[220px] py-6">
										<h3 className="mb-2 line-clamp-2 text-lg font-semibold">
											{article.title}
										</h3>
										<p className="mb-4 line-clamp-3 text-sm text-gray-600">
											{article.description}
										</p>
										<a
											href={article.link}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center font-medium text-[#EAC463] hover:text-[#e6c86e]"
										>
											Read
											<RxArrowTopRight className="ml-2 h-4 w-4" />
										</a>
									</div>
								</div>
							</CarouselItem>
						)
					})}
				</CarouselContent>
			</Carousel>
		</section>
	)
}
