'use client'
import { useState, useEffect } from 'react'

interface PerformanceData {
	year: string
	eur: number
	usd: number
}

interface PerformanceTableProps {
	performanceEntries: PerformanceData[]
	title: string
}

export default function PerformanceTable({
	performanceEntries,
	title,
}: PerformanceTableProps) {
	const [selectedCurrency, setSelectedCurrency] = useState<'eur' | 'usd'>('eur')
	const [isClient, setIsClient] = useState(false)

	useEffect(() => {
		setIsClient(true)
	}, [])

	const formatPercentage = (value: number) => {
		const formattedValue = value.toFixed(2)
		return value > 0 ? `+${formattedValue}%` : `${formattedValue}%`
	}

	return (
		<div className="mx-auto mb-16 w-full max-w-2xl">
			<h2 className="mb-4 mt-5 text-lg font-semibold md:text-[26px]">
				{selectedCurrency === 'eur'
					? `${title} in EUR (€)`
					: `${title} in USD ($)`}
			</h2>
			{/* Mobile Dropdown */}
			<div className="mb-4 rounded-lg bg-[#f8f8f8] sm:hidden">
				<select
					value={selectedCurrency}
					onChange={(e) => setSelectedCurrency(e.target.value as 'eur' | 'usd')}
					className="w-full rounded-lg border bg-inherit p-2 text-[#333]"
				>
					<option value="eur">EUR (€)</option>
					<option value="usd">USD ($)</option>
				</select>
			</div>
			<div className="bg-[#f8f8f8] p-5 shadow-lg">
				<table className="w-full border-collapse overflow-hidden rounded-lg p-5">
					<thead className="bg-[#f8f8f8] text-left text-base font-normal leading-6 text-[#7A7572]">
						<tr>
							<th className="px-4 py-2">Month</th>
							<th className="hidden px-4 py-2 sm:table-cell">EUR(€)</th>
							<th className="hidden px-4 py-2 sm:table-cell">USD($)</th>
							<th className="px-4 py-2 sm:hidden">Performance</th>
						</tr>
					</thead>
					<tbody>
						{performanceEntries?.map((row: any, index: any) => (
							<tr
								key={row.year}
								className={index % 2 === 0 ? 'bg-[#f8f8f8]' : 'bg-white'}
							>
								<td className="px-4 py-3">{row.year}</td>
								<td
									className={`hidden px-4 py-3 sm:table-cell ${row.eur > 0 ? 'text-[#22B299]' : 'text-[#EF5634]'}`}
								>
									{formatPercentage(row.eur)}
								</td>
								<td
									className={`hidden px-4 py-3 sm:table-cell ${row.usd > 0 ? 'text-[#22B299]' : 'text-[#EF5634]'}`}
								>
									{formatPercentage(row.usd)}
								</td>
								<td
									className={`px-4 py-3 sm:hidden ${row[selectedCurrency] > 0 ? 'text-[#22B299]' : 'text-[#EF5634]'}`}
								>
									{isClient
										? formatPercentage(row[selectedCurrency])
										: 'Loading...'}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
