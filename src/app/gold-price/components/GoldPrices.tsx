'use client'
import { useState, useEffect } from 'react'

// Define interfaces for props
interface PriceData {
	timestamp: string
	date?: string
	eur: number
	usd: number
	chf: number
}

interface ChangeData {
	value: number
	percentage: number
	positive: boolean
}

interface CurrencyChangeData {
	eur: ChangeData
	usd: ChangeData
	chf: ChangeData
}

interface GoldPricesProps {
	title: string
	priceData: PriceData[]
	changeData: CurrencyChangeData
}

export default function GoldPrices({
	title,
	priceData,
	changeData,
}: GoldPricesProps) {
	const [selectedCurrency, setSelectedCurrency] = useState<
		'eur' | 'usd' | 'chf'
	>('eur')
	const [isClient, setIsClient] = useState(false)

	useEffect(() => {
		setIsClient(true) // Ensure this runs only on the client side
	}, [])

	const formatCurrency = (value: number, currency: string) => {
		return new Intl.NumberFormat('de-DE', {
			style: 'currency',
			currency: currency,
			minimumFractionDigits: 2,
		}).format(value)
	}

	const getCurrencySymbol = (currency: string): string => {
		switch (currency.toLowerCase()) {
			case 'eur':
				return '€'
			case 'usd':
				return '$'
			case 'chf':
				return 'F'
			default:
				return ''
		}
	}

	const renderMobileValue = (row: PriceData) => {
		if (row.timestamp === 'Performance') {
			const value = row[selectedCurrency]
			return (
				<span className="rounded-full bg-emerald-100 px-2 py-0.5 text-sm text-[#22B299]">
					+{value}%
				</span>
			)
		}
		return formatCurrency(
			row[selectedCurrency] as number,
			selectedCurrency.toUpperCase(),
		)
	}

	const renderChangeRow = () => {
		const change = changeData?.[selectedCurrency] || {
			value: 0,
			percentage: 0,
			positive: true,
		}
		const textColorClass = change.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
		const bgColorClass = change.positive ? 'bg-emerald-100' : 'bg-red-100'
		const prefix = change.positive ? '+' : ''

		return (
			<tr className="border-b odd:bg-[#f8f8f8] even:bg-white">
				<td className="px-4 py-3">Veränderung</td>
				<td className="px-4 py-3 sm:hidden">
					{isClient ? (
						<div className="flex flex-wrap items-center justify-center gap-2">
							<span className={textColorClass}>
								{formatCurrency(change.value, selectedCurrency.toUpperCase())}
							</span>
							<span
								className={`rounded-full ${bgColorClass} px-2 py-0.5 text-sm ${textColorClass}`}
							>
								{prefix}
								{change.percentage}%
							</span>
						</div>
					) : (
						'Loading...'
					)}
				</td>
				<td className="hidden px-4 py-3 sm:table-cell">
					<div className="flex items-center gap-2">
						<span
							className={
								changeData?.eur?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}
						>
							{formatCurrency(changeData?.eur?.value ?? 0, 'EUR')}
						</span>
						<span
							className={`rounded-full ${
								changeData?.eur?.positive ? 'bg-emerald-100' : 'bg-red-100'
							} px-2 py-0.5 text-sm ${
								changeData?.eur?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}`}
						>
							{changeData?.eur?.positive ? '+' : ''}
							{changeData?.eur?.percentage ?? 0}%
						</span>
					</div>
				</td>
				<td className="hidden px-4 py-3 sm:table-cell">
					<div className="flex items-center gap-2">
						<span
							className={
								changeData?.usd?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}
						>
							{formatCurrency(changeData?.usd?.value ?? 0, 'USD')}
						</span>
						<span
							className={`rounded-full ${
								changeData?.usd?.positive ? 'bg-emerald-100' : 'bg-red-100'
							} px-2 py-0.5 text-sm ${
								changeData?.usd?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}`}
						>
							{changeData?.usd?.positive ? '+' : ''}
							{changeData?.usd?.percentage ?? 0}%
						</span>
					</div>
				</td>
				<td className="hidden px-4 py-3 sm:table-cell">
					<div className="flex items-center gap-2">
						<span
							className={
								changeData?.chf?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}
						>
							{formatCurrency(changeData?.chf?.value ?? 0, 'CHF')}
						</span>
						<span
							className={`rounded-full ${
								changeData?.chf?.positive ? 'bg-emerald-100' : 'bg-red-100'
							} px-2 py-0.5 text-sm ${
								changeData?.chf?.positive ? 'text-[#22B299]' : 'text-[#EF5634]'
							}`}
						>
							{changeData?.chf?.positive ? '+' : ''}
							{changeData?.chf?.percentage ?? 0}%
						</span>
					</div>
				</td>
			</tr>
		)
	}

	return (
		<div className="section rounded-lg shadow-sm">
			<h2 className="border-b py-4 text-xl font-semibold">{title}</h2>

			{/* Mobile Currency Selector */}
			<div className="py-4 sm:hidden">
				<div className="relative">
					<select
						id="currency-select"
						value={selectedCurrency}
						onChange={(e) =>
							setSelectedCurrency(e.target.value as 'eur' | 'usd' | 'chf')
						}
						className="w-full appearance-none rounded-lg border bg-white p-2 pr-8 text-[#333]"
					>
						<option value="eur">EUR ({getCurrencySymbol('eur')})</option>
						<option value="usd">USD ({getCurrencySymbol('usd')})</option>
						<option value="chf">CHF ({getCurrencySymbol('chf')})</option>
					</select>
					<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
						<svg
							className="h-4 w-4 text-gray-400"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 9l-7 7-7-7"
							/>
						</svg>
					</div>
				</div>
			</div>

			<div className="overflow-x-auto rounded-b-lg bg-[#f8f8f8] p-2 sm:p-5">
				<table className="w-full border-collapse text-[#181515]">
					<thead>
						<tr className="bg-white text-base font-normal leading-6 text-[#7A7572]">
							<th className="border-b px-4 py-2 text-left font-medium">
								Zeitpunkt
							</th>
							<th className="hidden border-b px-4 py-2 text-left font-medium sm:table-cell">
								EUR (€)
							</th>
							<th className="hidden border-b px-4 py-2 text-left font-medium sm:table-cell">
								USD ($)
							</th>
							<th className="hidden border-b px-4 py-2 text-left font-medium sm:table-cell">
								CHF (F)
							</th>
							<th className="border-b px-4 py-2 text-left font-medium sm:hidden">
								{selectedCurrency.toUpperCase()} (
								{getCurrencySymbol(selectedCurrency)})
							</th>
						</tr>
					</thead>
					<tbody>
						{priceData.map((row, index) => (
							<tr
								key={index}
								className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-[#f8f8f8]'}`}
							>
								<td className="px-4 py-3">
									<div className="flex flex-col sm:flex-row sm:items-center sm:gap-1">
										<span>{row.timestamp}</span>
										{row.date && (
											<span className="text-sm text-gray-500">
												({row.date})
											</span>
										)}
									</div>
								</td>
								<td className="px-4 py-3 sm:hidden">
									{isClient ? renderMobileValue(row) : 'Loading...'}
								</td>
								<td className="hidden px-4 py-3 sm:table-cell">
									{row.timestamp === 'Performance' ? (
										<span className="rounded-full bg-emerald-100 px-2 py-0.5 text-sm text-[#22B299]">
											+{row.eur}%
										</span>
									) : (
										formatCurrency(row.eur, 'EUR')
									)}
								</td>
								<td className="hidden px-4 py-3 sm:table-cell">
									{row.timestamp === 'Performance' ? (
										<span className="rounded-full bg-emerald-100 px-2 py-0.5 text-sm text-[#22B299]">
											+{row.usd}%
										</span>
									) : (
										formatCurrency(row.usd, 'USD')
									)}
								</td>
								<td className="hidden px-4 py-3 sm:table-cell">
									{row.timestamp === 'Performance' ? (
										<span className="rounded-full bg-emerald-100 px-2 py-0.5 text-sm text-[#22B299]">
											+{row.chf}%
										</span>
									) : (
										formatCurrency(row.chf, 'CHF')
									)}
								</td>
							</tr>
						))}
						{renderChangeRow()}
					</tbody>
				</table>
			</div>
		</div>
	)
}
