'use client'
import { Carousel, CarouselContent, CarouselItem } from '@/ui/carousel'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/urlFor'

// Interface for type safety
interface Collaborator {
	id: number
	name: string
	image:
		| {
				asset?: {
					_ref: string
				}
		  }
		| string
}

export default function Collaborators({ collaborators }: any) {
	const [slidesInView, setSlidesInView] = useState(5)

	useEffect(() => {
		const updateSlidesInView = () => {
			if (window.innerWidth < 640) {
				setSlidesInView(1.2) // Show one full slide and part of adjacent ones
			} else if (window.innerWidth < 1024) {
				setSlidesInView(3) // Show 3 slides for tablets
			} else {
				setSlidesInView(5) // Show 5 slides on desktops
			}
		}

		updateSlidesInView()
		window.addEventListener('resize', updateSlidesInView)
		return () => window.removeEventListener('resize', updateSlidesInView)
	}, [])

	return (
		<section className="bg-[#F8F8F8] py-28 md:pb-28">
			<div className="mx-auto px-4 md:max-w-[80%]">
				<h2 className="mb-12 text-center text-2xl font-bold md:text-3xl">
					Our Collaborators
				</h2>

				<Carousel
					opts={{
						align: 'center', // Ensures the active slide is centered
						loop: true,
						slidesToScroll: 1,
					}}
					hideDots={true}
					className="mx-auto w-full"
				>
					<CarouselContent className="flex gap-2">
						{collaborators?.collabs?.map((collaborator: Collaborator) => (
							<CarouselItem
								key={collaborator.id}
								className={`${
									slidesInView === 5
										? 'basis-1/5'
										: slidesInView === 3
											? 'basis-1/3'
											: 'basis-[65%]'
								}`}
							>
								<div className="flex h-40 items-center justify-center rounded-lg bg-white p-6 shadow-xl transition-shadow duration-200 hover:shadow-xl">
									<Image
										src={
											typeof collaborator.image === 'string'
												? collaborator.image
												: collaborator.image.asset
													? (urlFor({
															asset: { _ref: collaborator.image.asset._ref },
														}).url() ?? '/placeholder.svg')
													: '/placeholder.svg'
										}
										alt={collaborator.name || 'Collaborator'}
										className="max-h-full max-w-full object-contain"
										width={1000}
										height={1000}
									/>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			</div>
		</section>
	)
}
