'use client'

import { useState } from 'react'

interface ComparisonItem {
	metric: string
	value: string
	goldValue?: string
	silverValue?: string
}

interface ComparisonTableProps {
	title?: string
	description?: string
	items: ComparisonItem[]
	variant?: 'silver' | 'comparison'
}

export default function ComparisonTable({
	title,
	description,
	items,
	variant = 'silver',
}: ComparisonTableProps) {
	// State to track selected metal (gold or silver)
	const [selectedMetal, setSelectedMetal] = useState<'gold' | 'silver'>('gold')

	// Function to toggle between "gold" and "silver"
	const toggleMetal = () => {
		setSelectedMetal((prev) => (prev === 'gold' ? 'silver' : 'gold'))
	}

	return (
		<div className="container mx-auto my-10 w-full px-4 py-8">
			{title && (
				<h2 className="mb-4 text-center text-2xl font-semibold">{title}</h2>
			)}
			{description && (
				<p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-center">
					{description}
				</p>
			)}

			{/* Card for mobile */}
			<div className="max-w-xl rounded-lg border bg-white md:hidden">
				{/* Metal Toggle */}
				<div className="h-full w-full rounded-t-lg bg-[#F8F8F8] py-5 text-center text-lg font-medium">
					<button onClick={toggleMetal} className="rounded-md px-4 py-2">
						{selectedMetal === 'gold' ? 'Silver' : ' Gold'}
					</button>
				</div>
				<div className="divide-y">
					{items.map((item, i) => (
						<div key={i}>
							<div className="grid grid-cols-2 p-4">
								<div className="font-medium">{item.metric}</div>
								<div>
									{selectedMetal === 'gold' ? item.goldValue : item.silverValue}
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Table for large screens */}
			<div className="hidden md:block">
				<div className="w-full overflow-hidden rounded-lg border">
					{variant === 'silver' ? (
						<div className="divide-y">
							{items.map((item, i) => (
								<div key={i} className="grid grid-cols-2 text-sm md:text-base">
									<div className="bg-gray-50 p-4">{item.metric}</div>
									<div className="p-4">{item.value}</div>
								</div>
							))}
						</div>
					) : (
						<div className="divide-y">
							<div className="grid grid-cols-3 bg-gray-50 text-sm md:text-base">
								<div className="p-4 font-medium"></div>
								<div className="p-4 font-medium">Gold</div>
								<div className="p-4 font-medium">Silver</div>
							</div>
							{items.map((item, i) => (
								<div key={i} className="grid grid-cols-3 text-sm md:text-base">
									<div className="p-4">{item.metric}</div>
									<div className="p-4">{item.goldValue}</div>
									<div className="p-4">{item.silverValue}</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
