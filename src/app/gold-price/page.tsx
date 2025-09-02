'use client'

import React from 'react'
import usePageData from '@/lib/usePageData'
import RealTimeChart from '../components/RealTimeChart'
import PriceChart from './components/PriceChart'
import GoldPrices from './components/GoldPrices'
import Modules from '@/ui/modules'
import { expandShortcodes } from '@/ui/modules/Shortcode'

export default function Page() {
	const { page, loading, error } = usePageData('gold-price')

	if (loading) return <div>Loading...</div>
	if (error) return <div>{error}</div>
	if (!page) return <div>No page data found.</div>

	// Get all modules first
	const allModules = page.modules || []
	// Get the last two modules
	const firstModules = allModules.slice(0, 1)
	const secondModules = allModules.slice(1, 2)
	const thirdModules = allModules.slice(2, 3)
	const fourthModules = allModules.slice(3, 4)
	const finfthModules = allModules.slice(4, 5)
	const lastTwoModules = allModules.slice(-2)
	// Get all modules except the last two

	return (
		<>
			<div className="section flex">
				<div className="hidden w-1/3 md:mt-12 md:block">
					<RealTimeChart />
					<RealTimeChart />
				</div>
				<div className="w-full md:ml-5">
					<h1 className="font-inter my-10 text-[30px] text-xl font-semibold leading-tight text-[#181515] md:text-[42px] md:leading-normal">
						Gold Price
					</h1>
					<div className="flex w-full flex-col gap-4 md:flex-row">
						<div className="w-full">
							<Modules modules={firstModules} page={page} />
						</div>
						<div className="w-full">
							<Modules modules={secondModules} page={page} />
						</div>
					</div>

					<div className="my-10 -ml-5 rounded-lg">
						<Modules modules={thirdModules} page={page} />
					</div>
				</div>
			</div>
			<Modules modules={fourthModules} page={page} />

			<div>
				<div className="w-full bg-white p-0 md:my-5">
					<Modules modules={finfthModules} page={page} />
				</div>
			</div>

			{lastTwoModules.length > 0 && (
				<div className="section flex flex-col gap-4 md:flex-row">
					<Modules modules={lastTwoModules} page={page} />
				</div>
			)}
		</>
	)
}
