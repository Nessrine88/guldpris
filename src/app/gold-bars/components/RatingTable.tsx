'use client'
import { useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import { cn } from '@/lib/utils'

interface MetricProps {
	rating: number
	maxRating?: number
}

function Metric({ rating, maxRating = 5 }: MetricProps) {
	const clampedRating = Math.min(Math.max(rating, 0), maxRating)

	return (
		<div className="flex items-center justify-between py-2">
			<div className="flex gap-1">
				{Array.from({ length: maxRating }).map((_, i) => (
					<div
						key={i}
						className={cn(
							'h-2 w-2 rounded-full',
							i < clampedRating ? 'bg-emerald-500' : 'bg-gray-200',
						)}
					/>
				))}
			</div>
		</div>
	)
}

interface Metric {
	name: string
	ratings: number[]
	weights: string[]
}

interface ComparisonTableProps {
	metrics: Metric[]
	weights: string[]
	selectedWeight: string
	setSelectedWeight: (weight: string) => void
}

function ComparisonTable({
	metrics,
	weights,
	selectedWeight,
	setSelectedWeight,
}: ComparisonTableProps) {
	const isMobile = useMediaQuery({ maxWidth: 768 })

	if (!metrics || !weights || weights.length === 0) {
		return <div>No data available</div>
	}

	return (
		<div className="section mx-auto overflow-x-auto">
			<table className="min-w-full divide-y divide-gray-200 border">
				<thead className="bg-[#F8F8F8]">
					<tr>
						<th className="pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
							{/* Header for metrics names */}
						</th>
						{isMobile ? (
							<th
								colSpan={weights.length}
								className="bg-white px-3 py-3 text-center text-sm font-semibold text-gray-900"
							>
								<select
									className="px-3 py-2 text-sm text-gray-900"
									value={selectedWeight}
									onChange={(e) => setSelectedWeight(e.target.value)}
								>
									{weights.map((weight) => (
										<option key={weight} value={weight}>
											{weight}
										</option>
									))}
								</select>
							</th>
						) : (
							weights.map((weight) => (
								<th
									key={weight}
									className="px-3 py-3 text-center text-sm font-semibold text-gray-900"
								>
									{weight}
								</th>
							))
						)}
					</tr>
				</thead>
				<tbody className="divide-y divide-gray-200">
					{metrics.map((metric) => {
						const ratingIndex = weights.indexOf(selectedWeight)
						const rating = ratingIndex !== -1 ? metric.ratings[ratingIndex] : 0

						return (
							<tr key={metric.name}>
								<td className="whitespace-nowrap bg-[#f8f8f8] py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 md:bg-white">
									{metric.name}
								</td>
								{isMobile ? (
									<td className="px-3 py-4">
										<div className="flex justify-center">
											<Metric rating={rating} />
										</div>
									</td>
								) : (
									metric.ratings.map((rating, idx) => (
										<td key={idx} className="px-3 py-4">
											<div className="flex justify-center">
												<Metric rating={rating} />
											</div>
										</td>
									))
								)}
							</tr>
						)
					})}
				</tbody>
			</table>
		</div>
	)
}

interface ComparisonProps {
	weights: string[]
	metrics: Metric[]
}

export default function Comparison({ weights, metrics }: ComparisonProps) {
	const [selectedWeight, setSelectedWeight] = useState(weights[0])

	return (
		<ComparisonTable
			metrics={metrics}
			weights={weights}
			selectedWeight={selectedWeight}
			setSelectedWeight={setSelectedWeight}
		/>
	)
}
