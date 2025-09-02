'use client'

import { useState } from 'react'
import cn from 'classnames'
import { Button } from '../button'

interface Option {
	title: string
	value: string
}

interface GuldPrisCalculatorProps {
	metals?: Option[]
	investmentTypes?: Option[]
	title?: string
	description?: string
}

const sliderValues = [500, 5000, 10000, 15000, 20000]

export default function GuldPrisCalculator({
	metals = [
		{ title: 'Gold', value: 'Gold' },
		{ title: 'Silver', value: 'Silver' },
	],
	investmentTypes = [
		{ title: 'Cheapest Flexible Package', value: 'Cheapest Flexible Package' },
		{ title: 'High Yield', value: 'High Yield' },
	],
	title = '',
	description = '',
}: GuldPrisCalculatorProps) {
	const [amount, setAmount] = useState(500)
	const [metal, setMetal] = useState(metals[0].value)
	const [investmentType, setInvestmentType] = useState(investmentTypes[0].value)

	return (
		<div className="section mx-auto">
			<div className="rounded-3xl bg-white px-2 py-4 shadow-lg">
				<h1 className="text-center text-[42px] font-semibold">{title} </h1>
				<p className="py-4 text-center text-lg font-normal text-[#181515]">
					{description}{' '}
				</p>
				{/* Investment Amount Section */}
				<div>
					<h2 className="mb-8 text-center text-xl font-medium">
						How much do you want to invest?
					</h2>
					{/* Single Line Track and Markers */}
					<div className="relative mb-8">
						{/* Track */}
						<div className="absolute left-0 right-0 top-[9px] mx-6 h-1 rounded-full bg-gray-200">
							<div
								className="absolute left-0 h-1 rounded-full bg-[#EAC463]"
								style={{
									width: `${((amount - 500) / (20000 - 500)) * 100}%`,
								}}
							/>
						</div>

						{/* Markers */}
						<div className="flex justify-between">
							{sliderValues.map((value) => (
								<div
									key={value}
									className="relative flex cursor-pointer flex-col items-center"
									onClick={() => setAmount(value)}
								>
									<div
										className={cn(
											'h-5 w-5 rounded-full border-2 transition-colors duration-200',
											amount >= value
												? 'border-[#EAC463] bg-[#EAC463]'
												: 'border-gray-300 bg-white',
										)}
									/>
									<span className="mt-4 text-sm text-gray-600">
										~ €{value.toLocaleString()}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Manual Input Section */}
				<div className="mt-8">
					<p className="mb-4 text-center text-gray-600">
						Or enter your desired amount
					</p>
					<div className="flex justify-center">
						<input
							type="number"
							placeholder="Enter here"
							value={amount}
							onChange={(e) => setAmount(Number(e.target.value))}
							className="max-w-[180px] rounded-lg border border-gray-300 px-3 py-2 text-center focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#EAC463]"
						/>
					</div>
				</div>

				{/* Metal Selection Section */}
				<div className="mt-12">
					<h2 className="mb-6 text-center text-xl font-medium">
						Which metal do you want to invest in?
					</h2>
					<div className="flex justify-center gap-3">
						{metals.map((option) => (
							<button
								key={option.value}
								onClick={() => setMetal(option.value)}
								className={cn(
									'rounded-full px-8 py-2 text-sm transition-colors',
									metal === option.value
										? 'bg-black text-white'
										: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
								)}
							>
								{option.title}
							</button>
						))}
					</div>
				</div>

				{/* Investment Type Section */}
				<div className="mt-12">
					<h2 className="mb-6 text-center text-xl font-medium">
						What investment type are you?
					</h2>
					<div className="flex flex-wrap justify-center gap-3">
						{investmentTypes.map((option) => (
							<button
								key={option.value}
								onClick={() => setInvestmentType(option.value)}
								className={cn(
									'rounded-full px-6 py-2 text-sm transition-colors',
									investmentType === option.value
										? 'bg-black text-white'
										: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
								)}
							>
								{option.title}
							</button>
						))}
					</div>
				</div>

				{/* Calculate Button */}
				<div className="mt-12 flex justify-center">
					<Button
						className="h-auto rounded-xl bg-[#EAC463] px-12 py-4 text-base font-medium text-[#181515] transition-colors duration-200 hover:bg-[#d9b35a]"
						onClick={() => console.log('Calculate clicked')}
					>
						Calculate Proposal
					</Button>
				</div>
			</div>
		</div>
	)
}
