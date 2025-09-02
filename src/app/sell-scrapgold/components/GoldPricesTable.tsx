'use client'
import React, { useEffect, useState } from 'react'
import Img from '@/ui/Img'

// Component implementation
export default function GoldPricesTable({
	bgColor,
	textColor,
	tableBg,
	title,
	description,
	brands,
	goldTypes,
	publishedAt,
}: any) {
	const [isSmallScreen, setIsSmallScreen] = useState(false)
	const [selectedGoldType, setSelectedGoldType] = useState(0)

	useEffect(() => {
		const handleResize = () => {
			setIsSmallScreen(window.innerWidth <= 768)
		}
		handleResize()
		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	const handleGoldTypeChange = (event: any) => {
		setSelectedGoldType(Number(event.target.value))
	}

	return (
		<div className="mx-auto w-full" style={{ background: bgColor }}>
			<div className="section">
				<div
					className="my-4 text-center md:text-left"
					style={{ color: textColor }}
				>
					<h1 className="text-3xl font-bold tracking-tight">{title}</h1>
					<p className="text-muted-foreground my-4">{description}</p>
				</div>

				<div className="bg-card rounded-2xl pb-10">
					{isSmallScreen ? (
						<div
							style={{ background: tableBg }}
							className="overflow-hidden rounded-lg"
						>
							<table className="w-full border-collapse">
								<tbody className="text-sm">
									<tr className="border-b">
										<th className="bg-[#F8F8F8] p-3 text-center" scope="row">
											Type
										</th>
										<td className="p-3">
											<select
												className="w-full rounded-lg border bg-[#ECECEC] p-2 outline-none"
												onChange={handleGoldTypeChange}
												value={selectedGoldType}
											>
												{goldTypes.map((type: any, index: any) => (
													<option key={type.type} value={index}>
														{type.type}{' '}
														<span className="text-sm text-[#b56565]">
															({type.purity})
														</span>
													</option>
												))}
											</select>
										</td>
									</tr>
									<tr className="border-b">
										<th className="bg-[#F8F8F8] p-3 text-center" scope="row">
											Vægt i gram
										</th>
										<td className="p-3">
											<input
												type="number"
												defaultValue="1.0"
												className="w-20 rounded-lg border bg-[#ECECEC] p-2 text-center outline-none"
											/>{' '}
											g
										</td>
									</tr>
									{brands.map((brand: any) => (
										<tr key={brand.brandName} className="border-b">
											<th className="flex justify-center bg-[#F8F8F8] p-3 text-center">
												<Img
													image={brand.logo}
													alt={`${brand.brandName} Logo`}
													width={120}
													height={47}
													className="h-8 object-contain"
												/>
											</th>
											<td className="p-3">
												{brand.prices &&
												brand.prices[selectedGoldType] !== undefined
													? brand.prices[selectedGoldType]
													: 'N/A'}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<table className="w-full border-collapse overflow-hidden rounded-lg shadow-lg">
							<thead className="bg-[#F8F8F8] text-[#333]">
								<tr className="border-b text-sm font-semibold">
									<th className="border-b-2 px-6 py-4 text-center">Type</th>
									<th className="border-b-2 px-6 py-4 text-center">
										Vægt i gram
									</th>
									{brands?.map((brand: any) => (
										<th
											key={brand.brandName}
											className="border-b-2 px-6 py-4 text-center"
										>
											<Img
												image={brand.logo}
												alt={`${brand.brandName} Logo`}
												width={120}
												height={47}
												className="mx-auto h-8 object-contain"
											/>
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{goldTypes?.map((gold: any, index: any) => (
									<tr
										key={gold.type}
										className={`hover:bg-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
									>
										<td className="border-b px-6 py-4 text-center">
											<span className="font-bold">{gold.type}</span>
											<br />
											<span className="text-sm text-gray-500">
												{gold.purity}
											</span>
										</td>
										<td className="border-b px-6 py-4 text-center">
											<input
												type="number"
												defaultValue="1.0"
												className="w-20 rounded-lg border bg-[#ECECEC] p-2 text-center outline-none"
											/>{' '}
											g
										</td>
										{brands.map((brand: any) => (
											<td
												key={brand.brandName}
												className="border-b px-6 py-4 text-center font-bold"
											>
												{brand.prices && brand.prices[index] !== undefined
													? brand.prices[index]
													: 'N/A'}
											</td>
										))}
									</tr>
								))}
								<tr
									className="text-center font-medium"
									style={{ background: tableBg }}
								>
									<td className="px-6 py-4">
										<span className="text-sm text-gray-500">
											Senest opdateret
										</span>
										<br />
										<span className="text-xs text-gray-500">
											{publishedAt || '24. okt. 2023, 11:45'}{' '}
										</span>
									</td>
									<td className="px-6 py-4">Total:</td>
									{brands.map((brand: any) => (
										<td key={brand.brandName} className="px-6 py-4 text-center">
											0,00 kr.
										</td>
									))}
								</tr>
							</tbody>
						</table>
					)}
				</div>
			</div>
		</div>
	)
}
