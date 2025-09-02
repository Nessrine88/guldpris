'use client'
import React from 'react'
import { useState } from 'react'
import Img from '@/ui/Img'

// Toggle Button Component
const ToggleButton = () => {
	const [isChecked, setIsChecked] = useState(false)

	return (
		<div className="flex flex-shrink-0 items-center space-x-3">
			<p className={`text-sm md:text-base ${!isChecked ? 'font-bold' : ''}`}>
				Buying
			</p>
			<label
				htmlFor="AcceptConditions"
				className="relative inline-block h-5 w-10 cursor-pointer rounded-full bg-gray-300 transition has-[:checked]:bg-[#EAC463] sm:h-6 sm:w-12"
			>
				<input
					type="checkbox"
					id="AcceptConditions"
					className="peer sr-only"
					checked={isChecked}
					onChange={() => setIsChecked(!isChecked)}
				/>
				<span className="absolute inset-y-0 start-0 m-1 h-3 w-3 rounded-full bg-white transition-all peer-checked:start-5 sm:h-4 sm:w-4 sm:peer-checked:start-6"></span>
			</label>
			<p
				className={`text-xs sm:text-sm ${isChecked ? 'font-bold text-[#EAC463]' : ''}`}
			>
				Selling
			</p>
		</div>
	)
}

interface PaymentMethodCard {
	name: string
	icon: { asset: { url: string } }
}
interface PaymentMethodMobile {
	name: string
	icon: { asset: { url: string } }
}

interface PaymentMethodMobile {
	name: string
}

interface PaymentMethods {
	bankTransfer?: string
	card?: PaymentMethodCard[]
	mobile?: PaymentMethodMobile[]
}

interface Listing {
	price: number
	manufacturer: string
	certification: string
	weight: string
	spotPrice: number
	shipping: number
	paymentMethods: PaymentMethods
	image?: {
		asset: {
			url: string
		}
	}
}

interface PriceComparisonProps {
	goldBars: Listing[]
}

const PriceComparison: React.FC<PriceComparisonProps> = ({ goldBars }) => {
	return (
		<div className="section">
			<div className="p-4">
				<h1 className="p-4 text-[22px] font-semibold leading-[50px] md:text-[42px]">
					Price Comparison
				</h1>
				<div className="flex flex-wrap items-center gap-3 bg-[#F8F8F8] p-3 sm:gap-5 sm:p-4">
					<p className="whitespace-nowrap text-xs text-[#7A7572] md:text-sm">
						I want to see prices for:
					</p>
					<ToggleButton />
				</div>
			</div>
			<div className="mx-4 rounded-xl md:bg-[#f8f8f8]">
				<div className="">
					{goldBars?.map((listing, index) => (
						<div
							key={index}
							className={
								index % 2 === 0
									? 'dshadow-xl my-5 rounded-lg border bg-white md:border-none lg:my-0 lg:bg-[#F8F8F8] lg:shadow-none'
									: 'border bg-white shadow-xl md:border-none md:shadow-none'
							}
						>
							<div className="flex flex-col p-3 md:gap-8 lg:flex-row lg:items-center">
								{/* Product Image */}
								<div className="w-auto bg-white text-left md:bg-inherit">
									<Img
										image={
											listing.image
												? listing.image
												: { asset: { url: '/coin.png' } }
										}
										alt={listing.manufacturer || 'Gold Bar'}
										className="mx-auto h-32 w-32 object-contain"
										width={128}
										height={128}
									/>
								</div>

								{/* Product Details */}
								<div className="bg-white py-2 md:bg-inherit lg:w-1/5">
									<h3 className="mb-4 text-center text-xl font-bold md:text-left">
										{listing.manufacturer || 'Gold Bar'}
									</h3>
									<ul className="flex list-disc items-center justify-center gap-4 pl-4 text-center text-sm text-[#7A7572] md:list-none md:justify-normal md:-space-y-5 md:pl-0 md:text-left lg:flex-col lg:items-start">
										<li>Weight {listing.weight}</li>
										<li>{listing.manufacturer}</li>
										<li>{listing.certification}</li>
									</ul>
								</div>

								{/* Pricing Details */}
								<div className="lg:w-1/5">
									<div className="flex-col space-y-2">
										<div className="flex w-full justify-between bg-[#f8f8f8] py-2 md:justify-normal md:bg-inherit">
											<div className="font-medium text-gray-600 md:mr-3">
												Price:
											</div>
											<div>€{listing.price}</div>
										</div>
										<div className="flex justify-between md:justify-normal">
											<div className="mr-3 font-medium text-gray-600">
												Spot Price:
											</div>
											<div className="font-medium text-emerald-500">
												+{listing.spotPrice}%
											</div>
										</div>
										<div className="flex justify-between bg-[#f8f8f8] py-2 md:justify-normal md:bg-inherit">
											<div className="mr-3 font-medium text-gray-600">
												Shipment:
											</div>
											<div>from €{listing.shipping}</div>
										</div>
									</div>
								</div>

								{/* Payment Methods */}
								<div className="lg:w-1/4">
									<h4 className="mb-3 hidden font-medium text-gray-700 md:block">
										Payment Methods:
									</h4>
									<div className="space-y-2">
										{listing.paymentMethods?.bankTransfer && (
											<div className="flex items-center justify-between md:justify-normal">
												<span className="mr-3 text-gray-600">
													Bank Transfer:
												</span>
												<span className="text-sm">
													{listing.paymentMethods.bankTransfer}
												</span>
											</div>
										)}
										{(listing.paymentMethods?.card?.length ?? 0) > 0 && (
											<div className="flex items-center justify-between md:justify-normal">
												<span className="mr-3 text-gray-600">Card:</span>
												<div className="flex gap-2">
													{(listing.paymentMethods.card ?? []).map(
														(card, idx) => (
															<Img
																image={card.icon}
																alt={card.name}
																key={idx}
																className="h-5 w-auto"
															/>
														),
													)}
												</div>
											</div>
										)}
										{(listing.paymentMethods?.mobile?.length ?? 0) > 0 && (
											<div className="flex items-center justify-between md:justify-normal">
												<span className="mr-3 text-gray-600">Mobile:</span>
												<div className="flex gap-2">
													{(listing.paymentMethods.mobile ?? []).map(
														(mobile, idx) => (
															<Img
																image={mobile.icon}
																alt={mobile.name}
																key={idx}
																className="h-8 w-auto"
															/>
														),
													)}
												</div>
											</div>
										)}
									</div>
								</div>

								{/* Price and CTA */}
								<div className="flex items-center justify-between gap-3 md:flex-col md:justify-end md:text-right lg:w-1/6 lg:flex-col lg:items-end">
									<div>
										<div className="text-2xl font-bold">€{listing.price}</div>
										<div className="text-sm text-gray-500">
											€{(listing.price + listing.shipping).toFixed(2)} total
										</div>
									</div>
									<button
										className="mt-4 rounded-xl bg-[#EAC463] px-4 py-3 text-sm font-medium text-[#0F1121] transition-colors hover:bg-amber-500 md:mt-0"
										aria-label="Go to negotiation"
									>
										Gå til forhandle
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default PriceComparison
