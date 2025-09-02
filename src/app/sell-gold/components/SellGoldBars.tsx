'use client'

import LittleSideBar from '@/app/components/LittleSideBar'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/ui/select'

// Define the GoldBarPrice interface
interface GoldBarPrice {
	weight: string
	type: string
	price: string
	title: string
}

// Define the props interface
interface SellGoldBarsProps {
	title: string
	barWeights: GoldBarPrice[]
}

export default function SellGoldBars({ barWeights, title }: SellGoldBarsProps) {
	return (
		<div className="md:section mx-auto max-w-[1440px] py-6 md:my-16 md:py-8 lg:py-10">
			<div className="flex flex-col lg:flex-row">
				<LittleSideBar />

				<main className="flex-1 space-y-6">
					<h1 className="text-2xl font-bold md:text-[42px]">{title}</h1>

					<div className="grid gap-5 md:grid-cols-2">
						<div className="flex flex-col rounded-lg bg-white shadow-lg">
							<div className="flex flex-1 flex-col space-y-6 p-5">
								<h2 className="text-lg font-semibold">
									Who Pays The Best Price?
								</h2>
								<div className="flex flex-1 flex-col justify-between space-y-4">
									<div className="space-y-2">
										<label htmlFor="weight" className="text-sm font-medium">
											Bar weight:
										</label>
										<div className="rounded-md bg-[#F8F8F8]">
											<Select defaultValue={barWeights[0]?.weight || ''}>
												<SelectTrigger id="weight" className="w-full">
													<SelectValue placeholder="Select weight" />
												</SelectTrigger>
												<SelectContent>
													{barWeights.map((bar) => (
														<SelectItem key={bar.weight} value={bar.weight}>
															{bar.weight} - {bar.type}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
										</div>
									</div>
									<div>
										<button className="w-full rounded-md bg-[#E9B949] px-4 py-2.5 font-medium text-black transition-colors hover:bg-[#D6A93D]">
											Show purchase prices
										</button>
									</div>
								</div>
							</div>
						</div>

						<div className="flex flex-col rounded-lg bg-white shadow-lg">
							<div className="flex flex-1 flex-col space-y-4 p-5">
								<h2 className="text-lg font-semibold">
									Gold Bullion Purchase Prices
								</h2>
								<div className="flex-1 overflow-hidden rounded-lg border bg-[#F8F8F8]">
									<table className="w-full">
										<tbody>
											{barWeights.length > 0 ? (
												barWeights.map((bar, index) => (
													<tr
														key={bar.weight}
														className={`border-b last:border-0 ${index % 2 === 0 ? 'bg-white' : 'bg-[#F8F8F8]'}`}
													>
														<td className="p-2 font-medium">{bar.weight}</td>
														<td className="p-2 text-[#7A7572]">{bar.type}</td>
														<td className="p-2 text-right">
															<div className="text-xs text-[#7A7572]">
																up to
															</div>
															{bar.price}
														</td>
													</tr>
												))
											) : (
												<tr>
													<td colSpan={3} className="p-2 text-center">
														No gold bar prices available
													</td>
												</tr>
											)}
										</tbody>
									</table>
								</div>
							</div>
						</div>
					</div>
				</main>
			</div>
		</div>
	)
}
