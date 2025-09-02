'use client'
import { useState } from 'react'
import { Button } from '@/ui/button'
import { LiaCoinsSolid } from 'react-icons/lia'
import { AiOutlineGold } from 'react-icons/ai'
import Link from 'next/link'

const categories = [
	{
		icon: LiaCoinsSolid,
		label: 'Goldmünzen',
		id: 'gold-coins',
		link: '/category-page',
	},
	{
		icon: AiOutlineGold,
		label: 'Goldbarren',
		id: 'gold-bars',
		link: '/gold-bars',
	},
	{
		icon: LiaCoinsSolid,
		label: 'Silbermünzen',
		id: 'silver-coins',
		link: '/buy-silver',
	},
	{
		icon: AiOutlineGold,
		label: 'Silberbarren',
		id: 'silver-bars',
		link: '/buy-scrapgold',
	},
]

const LittleSideBar = () => {
	const [activeCategory, setActiveCategory] = useState(null)

	const handleClick = (id: any) => {
		setActiveCategory(id)
	}

	return (
		<div className="">
			{/* Sidebar */}
			<aside className="hidden w-full flex-shrink-0 md:block lg:w-64">
				<nav className="flex w-full flex-col gap-4 pb-2 sm:flex-row md:flex-col lg:flex-col xl:flex-col">
					{categories.map((Category) => (
						<Link
							href={`${Category.link}`}
							key={Category.id}
							onClick={() => handleClick(Category.id)}
							className={`group flex w-full items-center justify-start rounded-lg p-2 transition-colors hover:text-[#EAC463] ${
								activeCategory === Category.id
									? 'text-[#EAC463]'
									: 'text-[#181515]'
							}`}
						>
							<div
								className={`mr-4 flex flex-shrink-0 items-center justify-center rounded-full bg-[#F8EBCB] p-2 transition-colors group-hover:bg-[#EAC463] ${
									activeCategory === Category.id ? 'bg-[#EAC463]' : ''
								}`}
							>
								<Category.icon
									className={`h-6 w-6 transition-colors ${
										activeCategory === Category.id
											? 'text-[#181515]'
											: 'text-[#181515]'
									}`}
								/>
							</div>
							<span className="text-lg font-medium">{Category.label}</span>
						</Link>
					))}
				</nav>
			</aside>
		</div>
	)
}

export default LittleSideBar
