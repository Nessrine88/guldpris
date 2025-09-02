'use client'

import * as React from 'react'
import {
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	XAxis,
	YAxis,
	ReferenceArea,
} from 'recharts'
import { cn } from '@/lib/utils'

interface PriceChartProps {
	title?: string
	chartData?: { month: string; value: number }[]
	metal?: string
	selectedTimeframe?: string
	activeButton?: string
	bgColor?: string
	fontSize?: string
	Color?: string
}

export default function PriceChart({
	title = 'Price Dynamics',
	chartData = [
		{ month: 'Jan', value: 620 },
		{ month: 'Feb', value: 580 },
		{ month: 'Mar', value: 620 },
		{ month: 'Apr', value: 750 },
		{ month: 'May', value: 780 },
		{ month: 'Jun', value: 820 },
		{ month: 'Jul', value: 750 },
		{ month: 'Aug', value: 680 },
		{ month: 'Sep', value: 620 },
		{ month: 'Oct', value: 580 },
		{ month: 'Nov', value: 380 },
		{ month: 'Dec', value: 580 },
	],
	metal: initialMetal = 'gold',
	selectedTimeframe: initialTimeframe = 'EUR',
	activeButton: initialActiveButton = 'Gold',
	bgColor = '#ffffff',
	fontSize = '26px',
	Color,
}: PriceChartProps) {
	const [currentMetal, setMetal] = React.useState(initialMetal)
	const [currentTimeframe, setSelectedTimeframe] =
		React.useState(initialTimeframe)
	const [currentActiveButton, setActiveButton] =
		React.useState(initialActiveButton)

	const julyIndex = chartData.findIndex((item) => item.month === 'Jul')
	const junIndex = julyIndex > -1 ? julyIndex - 1 : 5
	const augIndex = julyIndex > -1 ? julyIndex + 1 : 7

	const handleMetalChange = (item: string) => {
		setMetal(item.toLowerCase())
		setActiveButton(item)
	}

	return (
		<div
			className={cn('rounded-xl p-0 md:m-5')}
			style={{ backgroundColor: bgColor }}
		>
			<div className="mb-6">
				<h2
					className="mb-4 font-semibold text-[#181515]"
					style={{ fontSize: fontSize, color: Color }}
				>
					{title}
				</h2>
			</div>
			<div
				className="rounded-lg p-4 shadow-lg"
				style={{ backgroundColor: bgColor }}
			>
				<div className="my-5 flex items-center justify-between border-b">
					<div className="relative flex w-fit gap-5 p-2">
						<div
							className="absolute bottom-0 left-0 h-[2px] bg-[#000]"
							style={{
								width: currentActiveButton === 'Gold' ? '50%' : '50%',
								transform:
									currentActiveButton === 'Gold'
										? 'translateX(0)'
										: 'translateX(100%)',
								transition: 'all 0.3s ease',
							}}
						/>
						{['Gold', 'Silver'].map((item) => (
							<button
								key={item}
								onClick={() => handleMetalChange(item)}
								className={cn(
									'pb-2 font-medium transition-colors',
									currentMetal === item.toLowerCase()
										? 'text-[#181515]'
										: 'text-[#7A7572] hover:text-[#181515]',
								)}
							>
								{item}
							</button>
						))}
					</div>
				</div>
				<div className="items-center pb-3 md:flex md:justify-between">
					<div className="flex items-center gap-2">
						<p
							className="font-semibold text-[#181515]"
							style={{ fontSize: `calc(${fontSize} * 0.9)` }} // Slightly smaller than title
						>
							€ 298.92
						</p>
						<div className="flex rounded-full bg-[#FFE5E5] px-3 py-1 text-sm text-[#FF4D4D]">
							-0.18%
						</div>
					</div>
					<div className="mt-4 flex gap-2 text-sm md:mt-0">
						{['DKK', 'EUR', 'USD'].map((currency) => (
							<button
								key={currency}
								className={`rounded-full px-4 py-1.5 transition-colors ${
									currentTimeframe === currency
										? 'bg-[#181515] text-white'
										: 'border border-[#E5E7EB] text-[#7A7572] hover:border-[#181515] hover:text-[#181515]'
								}`}
								onClick={() => setSelectedTimeframe(currency)}
							>
								{currency}
							</button>
						))}
					</div>
				</div>

				<div className="mt-6 h-[452px] w-full md:h-[400px]">
					<ResponsiveContainer width="100%" height="100%">
						<LineChart
							data={chartData}
							margin={{ top: 5, right: 0, left: 0, bottom: 0 }}
						>
							<defs>
								<linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stopColor="#F7B538" stopOpacity={0.1} />
									<stop offset="95%" stopColor="#F7B538" stopOpacity={0} />
								</linearGradient>
							</defs>
							<CartesianGrid
								stroke="#7A7572"
								opacity={0.1}
								horizontal={false}
								vertical={true}
							/>
							<XAxis
								dataKey="month"
								axisLine={false}
								tickLine={false}
								tickMargin={10}
								stroke="#7A7572"
								fontSize={12}
							/>
							<YAxis
								axisLine={false}
								tickLine={false}
								tickMargin={10}
								stroke="#7A7572"
								fontSize={12}
								domain={[0, Math.max(...chartData.map((d) => d.value)) * 1.2]}
							/>
							<ReferenceArea
								x1={chartData[junIndex]?.month}
								x2={chartData[augIndex]?.month}
								fill="#FFF9E7"
								fillOpacity={0.7}
							/>
							<Line
								type="monotone"
								dataKey="value"
								stroke="#F7B538"
								strokeWidth={2.5}
								dot={false}
								activeDot={{ r: 6, fill: '#F7B538' }}
								fill="url(#colorValue)"
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
			</div>
		</div>
	)
}
