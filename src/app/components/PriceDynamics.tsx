import { useState, useEffect } from 'react'

interface DataPoint {
	month: string
	value: number
}

interface PriceDynamicsProps {
	initialData: DataPoint[]
	initialMetal?: string
	initialTimeframe?: string
	chartWidth?: number
	chartHeight?: number
	padding?: number
}

export default function PriceDynamics({
	initialData,
	initialMetal = 'Gold',
	initialTimeframe = '1M',
	chartWidth = 800,
	chartHeight = 300,
	padding = 40,
}: PriceDynamicsProps) {
	const [selectedMetal, setSelectedMetal] = useState(initialMetal)
	const [selectedTimeframe, setSelectedTimeframe] = useState(initialTimeframe)
	const [data, setData] = useState<DataPoint[]>(initialData)

	useEffect(() => {
		const fetchData = async () => {
			let newData
			if (selectedMetal === 'Gold') {
				newData = initialData.map((d) => ({
					...d,
					value: d.value + Math.random() * 100 - 50,
				}))
			} else if (selectedMetal === 'Silver') {
				newData = initialData.map((d) => ({
					...d,
					value: d.value + Math.random() * 50 - 25,
				}))
			}
			setData(newData || [])
		}
		fetchData()
	}, [selectedMetal, selectedTimeframe, initialData])

	const maxValue = Math.max(...data.map((d) => d.value))
	const minValue = Math.min(...data.map((d) => d.value))

	const points = data
		.map((d, i) => {
			const x = (i * (chartWidth - 2 * padding)) / (data.length - 1) + padding
			const y =
				chartHeight -
				padding -
				((d.value - minValue) * (chartHeight - 2 * padding)) /
					(maxValue - minValue)
			return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
		})
		.join(' ')

	return (
		<div className="bg-black p-4 md:mb-16 md:p-10">
			<h2 className="container mx-auto mb-6 text-center text-[42px] font-semibold text-white md:text-left">
				Price Dynamics
			</h2>
			<div className="container mx-auto my-3 bg-white p-6">
				<div className="items-center md:flex md:justify-between">
					<div className="flex gap-4">
						<button
							className={`px-4 py-1 text-sm ${
								selectedMetal === 'Gold'
									? 'border-b-[3px] border-black font-bold'
									: 'text-gray-500'
							}`}
							onClick={() => setSelectedMetal('Gold')}
						>
							Gold
						</button>
						<button
							className={`px-4 py-1 text-sm ${
								selectedMetal === 'Silver'
									? 'border-b-[3px] border-black font-bold'
									: 'text-gray-500'
							}`}
							onClick={() => setSelectedMetal('Silver')}
						>
							Silver
						</button>
					</div>
					<div className="flex gap-2 text-sm">
						{['DKK', 'EUR', 'USD'].map((timeframe) => (
							<button
								key={timeframe}
								className={`my-5 px-3 py-1 text-sm ${
									selectedTimeframe === timeframe
										? 'rounded-2xl border-b-2 border-black bg-black text-white'
										: 'text-gray-500'
								}`}
								onClick={() => setSelectedTimeframe(timeframe)}
							>
								{timeframe}
							</button>
						))}
					</div>
				</div>
				<div className="border-b-1 mb-2 w-full border"></div>
				<div className="items-center gap-2 md:flex">
					<span className="text-sm font-bold text-gray-900 md:text-2xl">
						€ 298.92
					</span>
					<span className="ml-3 rounded-2xl bg-[#FFBDBD] px-2 py-1 text-sm text-[#19161D]">
						-0.18%
					</span>
				</div>
				<div className="relative" style={{ height: `${chartHeight}px` }}>
					<svg
						width="100%"
						height="100%"
						viewBox={`0 0 ${chartWidth} ${chartHeight}`}
						preserveAspectRatio="none"
					>
						{[0, 1, 2, 3, 4].map((tick) => {
							const y = padding + (tick * (chartHeight - 2 * padding)) / 4
							return (
								<g key={tick}>
									<line
										x1={padding}
										y1={y}
										x2={chartWidth - padding}
										y2={y}
										stroke="#e5e7eb"
										strokeWidth="1"
									/>
									<text
										x={padding - 10}
										y={y}
										textAnchor="end"
										alignmentBaseline="middle"
										className="fill-gray-500 text-xs"
									>
										{Math.round(maxValue - (tick * (maxValue - minValue)) / 4)}
									</text>
								</g>
							)
						})}
						{data.map((d, i) => {
							const x =
								(i * (chartWidth - 2 * padding)) / (data.length - 1) + padding
							return (
								<text
									key={i}
									x={x}
									y={chartHeight - 10}
									textAnchor="middle"
									className="fill-gray-500 text-xs"
								>
									{d.month}
								</text>
							)
						})}
						<path d={points} fill="none" stroke="#B4975A" strokeWidth="2" />
					</svg>
				</div>
			</div>
		</div>
	)
}
