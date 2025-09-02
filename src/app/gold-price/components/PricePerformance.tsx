'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/ui/select'

interface PriceData {
	period: string
	change: number
	percentage: number
}

interface PricePerformanceProps {
	title: string
	defaultCurrency: string
	exchangeRates: {
		EUR: number
		USD: number
		GBP: number
	}
	performanceData: PriceData[]
}

export default function PricePerformance({
	title,
	defaultCurrency,
	exchangeRates,
	performanceData,
}: PricePerformanceProps) {
	return (
		<>
			<PriceTable
				title={title}
				defaultCurrency={defaultCurrency}
				exchangeRates={exchangeRates}
				performanceData={performanceData}
			/>
		</>
	)
}

function PriceTable({
	title,
	defaultCurrency,
	exchangeRates,
	performanceData,
}: {
	title: string
	defaultCurrency: string
	exchangeRates: {
		EUR: number
		USD: number
		GBP: number
	}
	performanceData: PriceData[]
}) {
	const [currency, setCurrency] = useState(defaultCurrency)
	const [percentageMode, setPercentageMode] = useState('%')

	// Convert currency
	const convertedData = performanceData?.map((row) => {
		const rate = exchangeRates[currency as keyof typeof exchangeRates] || 1
		return {
			...row,
			change: Number((row.change * rate).toFixed(2)), // Ensure number type and convert based on exchange rate
			percentage:
				percentageMode === 'abs'
					? Number(Math.abs(row.change * rate).toFixed(2))
					: Number(row.percentage.toFixed(2)), // Convert % to abs if needed
		}
	})

	return (
		<div className="bg-card text-card-foreground rounded-lg">
			<h2 className="pb-5 text-lg font-semibold">{title}</h2>
			<div className="mb-5 bg-[#f8f8f8] p-3">
				<div className="flex gap-2 bg-[#f8f8f8] p-2">
					<Select value={currency} onValueChange={setCurrency}>
						<SelectTrigger className="w-[70px] bg-white">
							<SelectValue placeholder={currency} />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="EUR">EUR</SelectItem>
							<SelectItem value="USD">USD</SelectItem>
							<SelectItem value="GBP">GBP</SelectItem>
						</SelectContent>
					</Select>
					<Select value={percentageMode} onValueChange={setPercentageMode}>
						<SelectTrigger className="w-[70px] bg-white">
							<SelectValue placeholder={percentageMode} />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="%">%</SelectItem>
							<SelectItem value="abs">abs</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<div className="mt-4">
					<div className="text-muted-foreground grid grid-cols-3 gap-4 bg-white px-3 py-2 text-sm font-medium">
						<div>Period</div>
						<div>Amount ({currency})</div>
						<div>{percentageMode === '%' ? '%' : 'Abs'}</div>
					</div>
					<div className="mt-2">
						{convertedData?.map((row, index) => (
							<div
								key={row.period}
								className={cn(
									'grid grid-cols-3 gap-4 px-3 py-2',
									index % 2 === 0 ? 'bg-[#f8f8f8]' : 'bg-white',
								)}
							>
								<div className="font-medium">{row.period}</div>
								<div
									className={cn(
										'font-medium',
										row.change > 0 ? 'text-green-600' : 'text-red-600',
									)}
								>
									{row.change > 0 ? '+' : ''}
									{row.change}
								</div>
								<div
									className={cn(
										'font-medium',
										row.percentage > 0 ? 'text-green-600' : 'text-red-600',
									)}
								>
									{row.percentage > 0 ? '+' : ''}
									{row.percentage}
									{percentageMode === '%' ? '%' : ''}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
