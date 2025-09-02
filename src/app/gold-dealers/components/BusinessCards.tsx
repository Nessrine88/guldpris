'use client'

import React from 'react'
import { Button } from '@/ui/button'
import { Clock, Globe, Phone } from 'lucide-react'
import { RiMapPin2Fill } from 'react-icons/ri'
import Link from 'next/link'

interface Address {
	line1: string
	line2: string
	hours: Hours[]
}

interface Hours {
	day: string
	time: string
}

interface BusinessCardProps {
	name: string
	phone: string
	website: string
	address: Address[]
	slug: { current: string }
}

interface BusinessCardComponentProps {
	cards: BusinessCardProps[]
	params: { slug: string }
}

const ContactDetails = ({
	phone,
	website,
}: {
	phone: string
	website: string
}) => (
	<>
		<div className="flex items-center gap-2">
			<Phone className="mr-2 h-4 w-4 text-[#A3A1B7]" fill="#A3A1B7" />
			<span>{phone}</span>
		</div>
		<div className="flex items-center gap-2">
			<Globe className="h-5 w-5 text-white" fill="#A3A1B7" />
			<Link
				href={website}
				className="text-black hover:underline"
				target="_blank"
				rel="noopener noreferrer"
			>
				{website}
			</Link>
		</div>
	</>
)

export default function BusinessCards({
	cards,
	params,
}: BusinessCardComponentProps) {
	return (
		<div className="section mx-auto mt-10 rounded-lg px-4">
			<h1 className="font-inter mb-5 text-2xl font-semibold sm:text-3xl md:text-[42px]">
				Certified Gold Dealers
			</h1>
			<div className="mx-auto grid grid-cols-1 gap-4 rounded-lg sm:grid-cols-2 sm:gap-6 lg:grid-cols-2 lg:gap-8 xl:grid-cols-2">
				{cards?.map((card) => (
					<div className="section flex w-full flex-col gap-6 rounded-lg bg-[#F8F8F8] sm:gap-0">
						<div className="flex items-start justify-between">
							<Link
								key={card.slug?.current}
								className=" "
								href={`/gold-dealers/${card.slug?.current}`}
							>
								<h2 className="text-2xl font-semibold hover:text-gold">
									{card.name}
								</h2>
							</Link>
							<div className="flex flex-col items-start gap-1 text-sm sm:hidden">
								<ContactDetails phone={card.phone} website={card.website} />
							</div>
							<Button
								className="hidden h-10 rounded-full bg-[#f5e6c8] px-8 font-medium text-black hover:bg-[#f0ddb8] sm:flex"
								asChild
							>
								<Link
									href={card.website}
									target="_blank"
									rel="noopener noreferrer"
								>
									Visit Website
								</Link>
							</Button>
						</div>
						<div className="mt-5 hidden flex-col gap-1 sm:flex">
							<ContactDetails phone={card.phone} website={card.website} />
						</div>
						<div className="mt-5 flex flex-wrap gap-8">
							{card.address.map((addr, i) => (
								<div
									key={i}
									className={`flex items-start gap-2 ${i >= 2 ? 'hidden sm:flex' : ''}`}
								>
									<RiMapPin2Fill
										className="mt-1 h-4 w-4 text-white"
										fill="#A3A1B7"
									/>
									<div>
										<div>{addr.line1}</div>
										<div className="text-[#7A7572]">{addr.line2}</div>
									</div>
								</div>
							))}
						</div>
						{/* Show hours only for the first address */}
						{card.address[0]?.hours && (
							<div className="mt-5 rounded-lg bg-white p-4">
								<div className="mb-4 flex items-center gap-2">
									<Clock className="h-4 w-4 text-[#EAC463]" />
									<span className="font-medium">Opening Hours</span>
								</div>
								<div className="grid grid-cols-2 gap-y-1">
									{card.address[0].hours.map((hour, index) => (
										<React.Fragment key={index}>
											<div>{hour.day}</div>
											<div className="text-right">{hour.time}</div>
										</React.Fragment>
									))}
								</div>
							</div>
						)}
						<Button
							className="h-12 w-full rounded-full bg-[#f5e6c8] font-medium text-black hover:bg-[#f0ddb8] sm:hidden"
							asChild
						>
							<Link
								href={card.website}
								target="_blank"
								rel="noopener noreferrer"
							>
								Visit Website
							</Link>
						</Button>
					</div>
				))}
			</div>
		</div>
	)
}
