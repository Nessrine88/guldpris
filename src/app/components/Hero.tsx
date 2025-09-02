'use client'
import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import '../../app/globals.css'
import ProductsOverview from './ProductsOverview'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const ToggleButton = () => {
	const [isChecked, setIsChecked] = useState(false)

	return (
		<div className="flex flex-shrink-0 items-center space-x-3">
			<p className={`text-sm md:text-base ${!isChecked ? 'font-bold' : ''}`}>
				Buying
			</p>
			<label
				htmlFor="AcceptConditions"
				className="relative inline-block h-5 w-10 cursor-pointer rounded-full bg-gray-300 transition has-[:checked]:bg-[#EAC463] sm:h-6 sm:w-12"
			>
				<input
					type="checkbox"
					id="AcceptConditions"
					className="peer sr-only"
					checked={isChecked}
					onChange={() => setIsChecked(!isChecked)}
				/>
				<span className="absolute inset-y-0 start-0 m-1 h-3 w-3 rounded-full bg-white transition-all peer-checked:start-5 sm:h-4 sm:w-4 sm:peer-checked:start-6"></span>
			</label>
			<p
				className={`text-xs sm:text-sm ${isChecked ? 'font-bold text-[#EAC463]' : ''}`}
			>
				Selling
			</p>
		</div>
	)
}

interface NavItem {
	title: string
	href: string
}

const Hero = () => {
	const [activeItem, setActiveItem] = useState('Overview')
	const [data, setData] = useState(null)
	const pathname = usePathname()
	const categoryKeywords = ['category', 'category-page']
	const isCategoryPage = categoryKeywords.some((keyword) =>
		pathname.includes(keyword),
	)

	const navItems: NavItem[] = [
		{ title: 'Overview', href: 'api/overview' },
		{ title: 'Cheap', href: 'api/cheap' },
		{ title: 'New', href: 'api/new' },
		{ title: 'Popular', href: 'api/popular' },
		{ title: 'Trend', href: 'api/trend' },
	]

	// Fetch data dynamically when the tab changes
	useEffect(() => {
		const fetchData = async () => {
			try {
				const navItem = navItems.find((item) => item.title === activeItem)
				if (navItem) {
					const response = await fetch(navItem.href)
					const result = await response.json()
					setData(result)
				}
			} catch (error) {
				console.error('Error fetching data:', error)
			}
		}

		fetchData()
	}, [activeItem])

	return (
		<div className="section mx-auto my-0 max-w-[1440px] pb-0 lg:px-8">
			<div className="flex flex-col gap-5 lg:flex-row">
				<div className="hidden md:block lg:flex-shrink-0">
					<Sidebar />
				</div>

				<div className="min-w-0 flex-1">
					<h1 className="font-inter mb-3 mt-10 text-xl font-semibold leading-tight text-[#181515] sm:text-3xl md:text-[42px] md:leading-normal">
						Denmark's No. 1 Gold Comparison Portal
					</h1>

					<div className="flex flex-wrap items-center gap-3 bg-[#F8F8F8] p-3 sm:gap-5 sm:p-4">
						<p className="whitespace-nowrap text-xs text-[#7A7572] md:text-sm">
							I want to see prices for:
						</p>
						<ToggleButton />
					</div>

					{isCategoryPage && (
						<nav className="border-b">
							<ul className="flex gap-8">
								{navItems.map((item) => (
									<li key={item.title}>
										<button
											onClick={() => setActiveItem(item.title)}
											className={cn(
												'hover:text-foreground inline-block py-4 text-sm transition-colors',
												activeItem === item.title
													? 'text-foreground border-b-2 border-b-black font-semibold'
													: 'text-muted-foreground',
											)}
										>
											{item.title}
										</button>
									</li>
								))}
							</ul>
						</nav>
					)}

					<div className="w-full sm:mt-8">
						<div className="relative">
							<div className="w-full">
								<ProductsOverview />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Hero
