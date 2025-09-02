'use client'

import { PortableText } from '@portabletext/react'
import Pretitle from '@/ui/Pretitle'
import { lang } from '@/lib/env'
import { useState } from 'react'
import FeaturedProduct from '../fragments/FeaturedProduct'
import {
	Carousel,
	CarouselContent,
	CarouselPrevious,
	CarouselNext,
	CarouselItem,
} from '../carousel'
import React from 'react'

export default function FeaturedProducts({
	title,
	content,
	bars,
	coins,
}: Sanity.FeaturedProducts) {
	const [selectedTab, setSelectedTab] = useState<'bars' | 'coins'>('bars')

	// Determine products to display
	const productsToDisplay = selectedTab === 'bars' ? bars : coins

	// Limit the products to 4 items
	const limitedProducts = productsToDisplay?.slice(0, 4)

	return (
		<section className="my-28 bg-gray-100 py-10 text-center">
			<div className="section mx-auto">
				{/* Title & Content */}
				<div className="richtext mx-auto max-w-3xl">
					{title?.[lang] && <Pretitle>{title[lang]}</Pretitle>}
					<div className="text-lg text-[#7A7572]">
						{content?.[lang] && <PortableText value={content[lang]} />}
					</div>
				</div>

				{/* Tab Selector */}
				<div className="mt-10 flex justify-center space-x-6">
					{['bars', 'coins'].map((tab) => (
						<button
							key={tab}
							className={`rounded-full px-9 py-3 text-sm font-semibold transition-all duration-300 ${selectedTab === tab ? 'bg-ink text-white shadow-lg' : 'bg-gray-200 hover:bg-gray-300'}`}
							onClick={() => setSelectedTab(tab as 'bars' | 'coins')}
							aria-label={`Show ${tab}`}
						>
							{tab.charAt(0).toUpperCase() + tab.slice(1)}
						</button>
					))}
				</div>

				{/* Product Carousel */}
				<div className="relative mt-12">
					<Carousel
						opts={{
							align: 'start', // Align slides to the start to show a portion of the next slide
							loop: true,
							slidesToScroll: 1,
						}}
						hideDots={true}
						className="w-full"
					>
						<CarouselContent className="flex">
							{limitedProducts?.map((product) =>
								product ? (
									<CarouselItem
										key={product._key}
										className="flex basis-[75%] justify-center sm:basis-[45%] md:basis-0 lg:basis-[30%] xl:basis-[25%]"
									>
										<FeaturedProduct
											id={product.id}
											title={product.title}
											link={
												typeof product.link === 'string'
													? product.link
													: undefined
											}
											image={product.image}
										/>
									</CarouselItem>
								) : null,
							)}
						</CarouselContent>
						<div className="mx-auto mt-16 flex w-28 justify-center md:absolute md:-left-12 md:-right-12 md:top-1/2 md:mt-0 md:w-full md:-translate-y-1/2 md:justify-between">
							<CarouselPrevious className="relative -left-3 rounded-full border-2 border-gray-200 p-5 hover:border-black hover:bg-transparent hover:text-ink md:absolute md:-left-10" />
							<CarouselNext className="relative -right-3 rounded-full border-2 border-gray-200 p-5 hover:border-black hover:bg-transparent hover:text-ink md:absolute md:-right-10" />
						</div>
					</Carousel>
				</div>
			</div>
		</section>
	)
}
