'use client'

import { useState, useEffect } from 'react'
import { useMediaQuery } from 'react-responsive'
import { usePathname } from 'next/navigation'

// Interface based on the schema
interface HeaderWithData {
	header: string
	data: string[]
}

interface SilverInvestmentGuideProps {
	title: string
	headersWithData: HeaderWithData[]
}

// Transform headersWithData into rows for table display
const transformToRows = (
	headersWithData: HeaderWithData[],
): { [key: string]: string }[] => {
	const maxEntries = Math.max(...headersWithData.map((h) => h.data.length))
	const rows: { [key: string]: string }[] = []

	for (let i = 0; i < maxEntries; i++) {
		const row: { [key: string]: string } = {}
		headersWithData.forEach((headerData) => {
			row[headerData.header.toLowerCase()] = headerData.data[i] || 'N/A'
		})
		rows.push(row)
	}
	return rows
}

export default function SilverInvestmentGuide({
	title,
	headersWithData,
}: SilverInvestmentGuideProps) {
	const [isMounted, setIsMounted] = useState(false)
	const [layoutDetermined, setLayoutDetermined] = useState(false)
	const [useTableLayout, setUseTableLayout] = useState(true) // Default to table for SSR consistency

	const isMediumOrLarge = useMediaQuery({ query: '(min-width: 768px)' })
	const pathname = usePathname()

	useEffect(() => {
		setIsMounted(true)
		// Only determine layout after mounting
		setUseTableLayout(
			isMediumOrLarge || (pathname?.includes('goldbars') ?? false),
		)
		setLayoutDetermined(true)
	}, [isMediumOrLarge, pathname])

	// Extract headers and transform data into rows
	const headers = headersWithData.map((h) => h.header)
	const investmentOptions = transformToRows(headersWithData)

	// If not mounted, render a minimal placeholder with the same outer structure
	if (!isMounted) {
		return (
			<div className="mx-auto my-16 w-full bg-black py-10">
				<div className="space-y-4 p-4">
					<div>Loading...</div>
				</div>
			</div>
		)
	}

	// Render table layout by default until layout is determined, avoiding mismatch
	return (
		<div className="mx-auto my-16 w-full bg-black py-10">
			<div className="section space-y-4 p-4">
				{useTableLayout || !layoutDetermined ? (
					// Table Layout for Medium/Large Screens, "goldbars" route, or initial render
					<div className="w-full bg-black text-white">
						<div className="container mx-auto">
							<h2 className="mb-8 text-center text-[26px] font-bold md:text-3xl">
								{title}
							</h2>
							<div className="overflow-hidden rounded-lg bg-white p-5">
								<div className="overflow-x-auto">
									<table className="w-full table-fixed border">
										{' '}
										{/* Added table-fixed */}
										<thead className="bg-[#f8f8f8] text-gray-900">
											<tr>
												{headers.map((header, index) => (
													<th
														key={index}
														className="w-1/[-] px-6 py-4 text-left text-sm font-semibold" // Equal width placeholder
														style={{ width: `${100 / headers.length}%` }} // Dynamically set equal width
													>
														{header}
													</th>
												))}
											</tr>
										</thead>
										<tbody className="divide-y divide-gray-200 text-gray-900">
											{investmentOptions.map((option, rowIndex) => (
												<tr key={`row-${rowIndex}`}>
													{headers.map((header, colIndex) => (
														<td key={colIndex} className="px-6 py-4 text-sm">
															{option[header.toLowerCase()]}
														</td>
													))}
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</div>
						</div>
					</div>
				) : (
					// Card Layout for Small Screens (non-"goldbars" routes) after layout determined
					<div>
						{investmentOptions.map((option, rowIndex) => (
							<div
								key={`card-${rowIndex}`}
								className="my-5 overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
							>
								<div className="grid grid-cols-1">
									{headers.map((header, idx) => (
										<div
											key={idx}
											className={`flex items-${
												idx === 0 ? 'center' : 'start'
											} ${idx < headers.length - 1 ? 'border-b border-gray-200' : ''}`}
										>
											<div className="flex h-full w-[130px] items-center bg-[#f8f8f8] p-5 font-medium">
												{header}
											</div>
											<div className="ml-5 w-[calc(100%-130px)] p-5">
												{option[header.toLowerCase()]}
											</div>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}
