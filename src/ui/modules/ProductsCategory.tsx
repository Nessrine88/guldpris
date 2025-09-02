'use client'
import React, { useState } from 'react'
import { lang } from '@/lib/env'
import Link from 'next/link'
import Img from '../Img'

interface Product {
	_id: string
	title: { [key: string]: string }
	image?: any
	description: { [key: string]: string }
	price: number
}

interface Category {
	title: { [key: string]: string }
	content: { [key: string]: string }
	cheap?: Product[]
	popular?: Product[]
	manufacturer?: Product[]
}

const ProductsCategory = ({
	title,
	content,
	cheap,
	popular,
	manufacturer,
}: Category) => {
	const [activeTab, setActiveTab] = useState('overview')

	const getAllProducts = () => {
		return [...(cheap || []), ...(popular || []), ...(manufacturer || [])]
	}

	const getActiveProducts = () => {
		switch (activeTab) {
			case 'cheap':
				return cheap || []
			case 'popular':
				return popular || []
			case 'manufacturer':
				return manufacturer || []
			case 'overview':
				return getAllProducts()
			default:
				return []
		}
	}

	const activeProducts = getActiveProducts()

	return (
		<div className="max-w-screen mx-0 min-h-screen bg-[#F8F8F8] px-0 py-8 sm:px-4 lg:px-10">
			<div className="section">
				{/* Title */}
				<h1 className="mb-6 text-[26px] font-semibold text-gray-900 md:text-[42px]">
					{title?.[lang]}
				</h1>
				<p>{content?.[lang]} </p>
				{/* Tabs */}
				<div className="mb-8 border-b border-gray-200">
					<nav className="-mb-px flex space-x-4 md:space-x-8">
						{['Overview', 'Popular', 'Cheap', 'Manufacturer'].map((tab) => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab.toLowerCase())}
								className={`whitespace-nowrap border-b-2 px-1 pb-4 text-sm font-medium ${
									activeTab === tab.toLowerCase()
										? 'border-[#181515] font-bold text-[#181515] hover:border-[#181515] hover:text-[#181515]'
										: 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
								} `}
							>
								{tab}
							</button>
						))}
					</nav>
				</div>

				{/* Products Grid */}
				<div className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
					{activeProducts.map((product: Product) => (
						<Link
							key={product._id}
							href={`/product/${product._id}`}
							className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:shadow-lg"
						>
							<div className="aspect-video max-h-[300px] max-w-[310px] overflow-hidden border-b p-5">
								{product.image && (
									<Img
										image={product.image}
										className="h-full w-full object-contain"
										alt={product?.title?.[lang] || 'Royal Arms Gold Bar'}
									/>
								)}
							</div>
							<div className="flex-col items-center justify-center p-4 md:flex-row md:justify-between lg:flex-row">
								<div>
									<h3 className="text-sm font-medium text-gray-900">
										{product.title?.[lang] || 'Royal Arms'}
									</h3>
									<p className="mt-1 text-xs text-gray-500">1 oz gold</p>
								</div>

								<div className="mt-2 items-center justify-between">
									<span className="mr-2 text-xs text-gray-500 md:mx-2">
										from
									</span>
									<span className="text-sm font-medium text-gray-900">
										€{product.price || '298.92'}
									</span>
								</div>
							</div>
						</Link>
					))}
				</div>

				{activeProducts.length === 0 && (
					<p className="mt-8 text-center text-gray-500">
						No products available for this category.
					</p>
				)}
			</div>
		</div>
	)
}

export default ProductsCategory
