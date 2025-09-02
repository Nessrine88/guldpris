'use client'
import { useEffect, useState } from 'react'
import { getProductsData } from '@/ui/getProductsData'
import { calculateLowestPrice, roundToNearestTroyOunce } from '@/lib/utils'
import {
	CartesianGrid,
	Line,
	LineChart,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	Area,
	AreaChart,
} from 'recharts'
import { ChevronDown } from 'lucide-react'

interface Product {
	id: string
	weight: number
	price: number
	lowestPrice: number
	formattedWeight: string
}

interface GoldData {
	weight: string
	price: number
}

const currencies = ['EUR', 'USD', 'GBP']
const units = ['kg', 'oz', 'g']
const timeRanges = [
	{ label: '1 Day', value: '1D' },
	{ label: '7 Days', value: '7D' },
	{ label: '30 Days', value: '30D' },
	{ label: '3 Months', value: '3M' },
	{ label: '1 Year', value: '1Y' },
]

export default function RealTimeChart() {
	const [products, setProducts] = useState<Product[]>([])
	const [weightData, setWeightData] = useState<GoldData[]>([])
	const [currency, setCurrency] = useState('EUR')
	const [unit, setUnit] = useState('kg')
	const [timeRange, setTimeRange] = useState('7D')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [currentPrice, setCurrentPrice] = useState('22.92')
	const [priceChange, setPriceChange] = useState('-0.12')

	useEffect(() => {
		const fetchProducts = async () => {
			setLoading(true)
			setError(null)

			try {
				const content = await getProductsData()
				const formattedProducts = content.data.products.map((product: any) => ({
					...product,
					lowestPrice: calculateLowestPrice(product),
					formattedWeight: roundToNearestTroyOunce(product.weight) || 'N/A',
				}))
				setProducts(formattedProducts)

				// Mock data with the exact values from the image
				const mockWeightData = [
					{ weight: '01.09', price: 2000 },
					{ weight: '02.09', price: 4000 },
					{ weight: '03.09', price: 6000 },
					{ weight: '04.09', price: 3000 },
					{ weight: '05.09', price: 2000 },
				]
				setWeightData(mockWeightData)
			} catch (err) {
				setError('Failed to fetch product data. Please try again later.')
			} finally {
				setLoading(false)
			}
		}

		fetchProducts()
	}, [currency, unit, timeRange])

	const CustomTooltip = ({ active, payload, label }: any) => {
		if (active && payload && payload.length) {
			return (
				<div className="rounded border border-gray-200 bg-white shadow-sm">
					<p className="text-sm">{`${label}`}</p>
					<p className="text-sm font-semibold">{`${payload[0].value}`}</p>
				</div>
			)
		}
		return null
	}

	return (
		<div className="hidden w-full rounded-lg bg-[#F8F8F8] p-5 md:block">
			{/* Filters Row */}
			<div className="mb-5 flex gap-2">
				{/* Currency Selector */}
				<select
					className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm"
					value={currency}
					onChange={(e) => setCurrency(e.target.value)}
				>
					{currencies.map((curr) => (
						<option key={curr} value={curr}>
							{curr}
						</option>
					))}
				</select>

				{/* Unit Selector */}
				<select
					className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm"
					value={unit}
					onChange={(e) => setUnit(e.target.value)}
				>
					{units.map((unitOption) => (
						<option key={unitOption} value={unitOption}>
							{unitOption}
						</option>
					))}
				</select>

				{/* Time Range Selector */}
				<select
					className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm"
					value={timeRange}
					onChange={(e) => setTimeRange(e.target.value)}
				>
					{timeRanges.map((range) => (
						<option key={range.value} value={range.value}>
							{range.label}
						</option>
					))}
				</select>
			</div>

			{/* Price Information */}
			<div className="my-10 mb-6 flex items-center justify-between">
				<h2 className="text-xl font-semibold">Silver</h2>
				<div className="flex items-center justify-center gap-2">
					<div className="text-lg font-bold">€{currentPrice}</div>
					<div className="rounded-2xl bg-[#FFBDBD] px-2 py-1 text-sm text-ink">
						{priceChange}%
					</div>
				</div>
			</div>

			{/* Loading and Error States */}
			{loading && <p>Loading data...</p>}
			{error && <p className="text-red-500">{error}</p>}

			{/* Chart */}
			<div className="-ml-10 h-[250px] w-full">
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={weightData}>
						<defs>
							<linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#f5edda" />
								<stop offset="95%" stopColor="#f5edda" />
							</linearGradient>
						</defs>
						<CartesianGrid
							stroke="#ccc"
							strokeDasharray="3 3"
							horizontal={true}
							vertical={false}
						/>
						<XAxis
							dataKey="weight"
							axisLine={false}
							tickLine={false}
							tick={{ fontSize: 12 }}
						/>
						<YAxis
							axisLine={false}
							tickLine={false}
							tick={{ fontSize: 12 }}
							domain={[0, 8000]}
							ticks={[0, 2000, 4000, 6000, 8000]}
							tickFormatter={(value) => `${value === 0 ? '0' : value / 1000}K`}
						/>
						<Tooltip content={<CustomTooltip />} />
						<Area
							type="monotone"
							dataKey="price"
							stroke="#EAC463"
							strokeWidth={2}
							fill="url(#colorPrice)"
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}
