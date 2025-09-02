'use client'

import * as React from 'react'
import Image from 'next/image'
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/ui/carousel'
import type { CarouselApi } from '@/ui/carousel'
import Img from '@/ui/Img'
import { urlFor } from '@/lib/sanity/urlFor'

interface Product {
	id: string
	image: string
	asset: any // Update this type according to the actual structure of the asset
}

interface ProductViewProps {
	products: Product[]
	description: string
	title: string
	image?: string
}

export default function ProductView({
	products = [],
	description,
	title,
}: ProductViewProps) {
	const sanitizedTitle = title.replace(/[\u200B-\u200D\uFEFF]/g, '')
	const [api, setApi] = React.useState<CarouselApi>()
	const [current, setCurrent] = React.useState(0)

	React.useEffect(() => {
		if (!api) return

		setCurrent(api.selectedScrollSnap())
		api.on('select', () => {
			setCurrent(api.selectedScrollSnap())
		})
	}, [api])

	if (!products || products.length === 0) {
		return <div>No products to display.</div>
	}

	return (
		<div className="section mx-auto px-4 py-6">
			<div className="grid items-center gap-16 lg:grid-cols-2">
				<div className="relative">
					<Carousel
						setApi={setApi}
						opts={{ align: 'start', loop: true }}
						hideDots={true}
						className="w-full"
					>
						<CarouselContent className="-ml-2 md:-ml-4">
							{products.map((product) => (
								<CarouselItem key={product.id} className="pl-2 md:pl-4">
									<div className="bg-[#F8F8F8] py-5">
										<div className="py-auto flex flex-col p-4 sm:p-6">
											<div className="mb-4 flex flex-1 items-center justify-center">
												<Image
													src={urlFor(product?.asset).url()}
													alt={sanitizedTitle}
													width={400}
													height={400}
													className="object-contain"
												/>
											</div>
										</div>
									</div>
								</CarouselItem>
							))}
						</CarouselContent>
						<div className="absolute left-0 top-1/2 w-full">
							<CarouselPrevious
								className="absolute left-[20px] hidden p-5 hover:text-white md:flex"
								aria-label="Previous image"
							/>
							<CarouselNext
								className="absolute right-[20px] hidden p-5 hover:text-white md:flex"
								aria-label="Next image"
							/>
						</div>
					</Carousel>

					<div className="mt-4 flex flex-wrap justify-center gap-2 overflow-hidden">
						{products.map((product, index) => (
							<Image
								key={product.id}
								src={urlFor(product.asset).url()}
								alt={`Thumbnail ${index + 1}`}
								width={70}
								height={70}
								className={`transition-al mx-1 cursor-pointer rounded-md bg-[#F8F8F8] object-contain p-2 ${
									current === index
										? 'border-2 border-[#EAC463] bg-white shadow-md'
										: 'hover:bg-gray-100'
								}`}
								onClick={() => api?.scrollTo(index)}
							/>
						))}
					</div>
				</div>

				<div className="space-y-6">
					<div>
						<h1 className="pb-6 text-4xl font-bold">{title}</h1>
						<p className="text-muted-foreground mt-4 text-base font-normal text-[#7A7572]">
							{description}
						</p>
					</div>
					<div className="space-y-2 rounded-lg px-8 py-2 shadow-lg">
						<div className="flex justify-between">
							<span>Fineness</span>
							<span>999.9</span>
						</div>
						<div className="flex justify-between">
							<span>VAT</span>
							<span>0%</span>
						</div>
						<div className="flex justify-between">
							<span>Unit</span>
							<span>999.9</span>
						</div>
						<div className="flex justify-between">
							<span>Material</span>
							<span>Gold</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
