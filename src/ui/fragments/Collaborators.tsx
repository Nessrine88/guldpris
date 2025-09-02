'use client'
import { useEffect, useState } from 'react'
import { Carousel, CarouselContent, CarouselItem } from '@/ui/carousel'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/urlFor'
import { fetchCollaborators } from '@/lib/collaborators'

type Collaborator = {
	_id: string
	name?: string
	title: string
	image?: {
		asset?: {
			_ref?: string
		}
	}
}

export default function Collaborators({ productId }: { productId: string }) {
	const [collaborators, setCollaborators] = useState<Collaborator[]>([])

	useEffect(() => {
		const getCollaborators = async () => {
			const data = await fetchCollaborators(productId)
			if (data && data.collabs) {
				const formattedCollaborators = data.collabs.map((collab: any) => ({
					_id: collab._id,
					name: collab.name,
					title: collab.title,
					image: collab.image
						? { asset: { _ref: collab.image.asset?._ref } }
						: undefined,
				}))
				setCollaborators(formattedCollaborators)
			}
		}

		getCollaborators()
	}, [productId])

	const getImageSrc = (collaborator: Collaborator) => {
		if (
			collaborator.image &&
			collaborator.image.asset &&
			collaborator.image.asset._ref
		) {
			return urlFor({ asset: { _ref: collaborator.image.asset._ref } }).url()
		}
		return '/coin.png'
	}

	return (
		<section className="bg-[#F8F8F8] pt-12 sm:py-16 md:pt-20 lg:pt-28">
			<div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
				<h2 className="mb-6 text-center text-2xl font-semibold sm:mb-8 sm:text-3xl md:mb-10 md:text-4xl lg:text-[42px]">
					Our Collaborators
				</h2>

				<Carousel
					opts={{
						align: 'start',
						loop: true,
						slidesToScroll: 1,
					}}
					hideDots={true}
					className="mx-auto w-[90%]"
				>
					<CarouselContent className="-ml-4 md:-ml-6">
						{collaborators.map((collaborator, index) => (
							<CarouselItem
								key={collaborator._id || `collaborator-${index}`}
								className="basis-full pl-4 sm:basis-1/2 md:basis-1/5 md:pl-6"
							>
								<div className="flex h-[100px] w-full items-center justify-center rounded-lg bg-white p-4 transition-shadow duration-200 hover:shadow-xl sm:h-[120px] md:h-[130px] lg:h-[142px]">
									<Image
										src={getImageSrc(collaborator) || '/placeholder.svg'}
										alt={collaborator.name || 'Collaborator image'}
										width={252}
										height={142}
										className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
										loading="lazy"
										onError={(e) => {
											e.currentTarget.src = '/coin.png'
											e.currentTarget.onerror = null
										}}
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
