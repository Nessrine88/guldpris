'use client'

import { useState } from 'react'
import { SanityImageObject } from '@sanity/image-url/lib/types/types'
import { MapPin, Phone, Clock, Globe } from 'lucide-react'
import { RiMapPin2Fill } from 'react-icons/ri'
import CollaboratorsSection from '@/app/CollaboratorsSection'
import VideoPlayer from '@/app/gold-dealer/Video'
import Img from '@/ui/Img'
import ProductCarousel from '@/ui/modules/ProductCarousel'
import React from 'react'
import Link from 'next/link'

// Define proper types for the card props
interface BusinessHour {
	day: string
	time: string
}

interface Address {
	line1: string
	line2?: string
	hours?: BusinessHour[] // Hours are now part of each address
}

interface Module {
	_key?: string
	title: string
	products?: any[]
}

interface GoldDealerCard {
	name?: string
	image?: SanityImageObject
	website?: string
	description?: string
	address?: Address[] // Changed to array of addresses
	phone?: string
	videoUrl?: string
	title?: string
	modules?: Module[]
}

export default function GoldDealersPageClient({
	card,
}: {
	card: GoldDealerCard
}) {
	const [selectedTab, setSelectedTab] = useState('description')
	const tabs = [
		{ key: 'description', label: 'Description' },
		{ key: 'opening-hours', label: 'Opening Hours' },
		{ key: 'price-list', label: 'Price List' },
		{ key: 'reviews', label: 'Reviews' },
	]

	return (
		<>
			<div className="section mx-auto px-4">
				<h1 className="mb-8 text-4xl font-bold">Certified Gold Dealers</h1>

				<div className="mb-8 flex flex-wrap gap-4">
					{tabs.map((tab) => (
						<button
							key={tab.key}
							onClick={() => setSelectedTab(tab.key)}
							className={`rounded-full px-5 py-2 text-sm font-medium shadow-md transition-all duration-300 ${selectedTab === tab.key ? 'bg-black text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
						>
							{tab.label}
						</button>
					))}
				</div>

				{selectedTab === 'description' && (
					<div className="flex flex-col items-center justify-between gap-10 rounded-lg bg-white md:flex-row">
						<div className="w-full md:w-1/2">
							<Img
								image={card.image}
								alt={card.name || 'Gold Dealer'}
								className="h-auto max-h-[400px] w-full rounded-lg object-cover shadow-md"
							/>
						</div>

						<div className="w-full space-y-4 text-[#181515] md:w-1/2">
							<div className="flex items-center justify-between">
								<div>
									<h2 className="text-3xl font-semibold">
										{card.name || 'Agosi'}
									</h2>
								</div>
								<div>
									{card.website && (
										<div className="flex items-center gap-2 text-[#181515]">
											<Globe className="h-5 w-5 text-white" fill="#A3A1B7" />
											<Link
												href={card.website}
												className="hover:underline"
												target="_blank"
											>
												{card.website}
											</Link>
										</div>
									)}
								</div>
							</div>

							<p className="leading-relaxed text-gray-700">
								{card.description || 'No description available.'}
							</p>

							{card.address && card.address.length > 0 && (
								<div className="space-y-2">
									{card.address.map((addr, index) => (
										<div key={index} className="flex items-center gap-2">
											<RiMapPin2Fill
												className="mt-1 h-4 w-4 text-white"
												fill="#A3A1B7"
											/>
											<span>
												{addr.line1}
												{addr.line2 && `, ${addr.line2}`}
											</span>
										</div>
									))}
								</div>
							)}
						</div>
					</div>
				)}

				{card.address && card.address.length > 0 ? (
					<div className="space-y-6">
						{card.address.map((addr, index) => (
							<div key={index} className="rounded-lg bg-white p-4">
								<div className="mb-4 flex items-start">
									<RiMapPin2Fill
										className="mt-1 h-4 w-4 text-white"
										fill="#A3A1B7"
									/>
									<div>
										<p className="font-medium text-gray-700">{addr.line1}</p>
										{addr.line2 && (
											<p className="text-gray-500">{addr.line2}</p>
										)}
									</div>
								</div>
								{/* ... phone and hours rendering ... */}
							</div>
						))}
					</div>
				) : (
					<p className="text-gray-600">No address information available.</p>
				)}

				{selectedTab === 'price-list' && (
					<div className="rounded-lg bg-white p-6 text-center text-gray-600 shadow-lg">
						Price list content will be displayed here.
					</div>
				)}

				{selectedTab === 'reviews' && (
					<div className="rounded-lg bg-white p-6 text-center text-gray-600 shadow-lg">
						Reviews will be displayed here.
					</div>
				)}
			</div>

			{card.videoUrl && (
				<div className="mt-8">
					<VideoPlayer videoUrl={card.videoUrl} title={card.title || ''} />
				</div>
			)}

			{card.modules && card.modules.length > 0 && (
				<div className="mt-12 space-y-8">
					{card.modules.map((module, index) => (
						<div
							key={module._key || `module-${index}`}
							className="rounded-lg bg-white -p-10 shadow-lg"
						>
							{module.products && module.products.length > 0 && (
								<ProductCarousel
									title={module.title}
									products={module.products}
									hideDots={false}
								/>
							)}
						</div>
					))}
				</div>
			)}

			<div className="mt-12">
				<CollaboratorsSection />
			</div>
		</>
	)
}
