import { getSite } from '@/lib/sanity/queries'
import Link from 'next/link'
import Navigation from './Navigation'
import { Button } from '@/ui/button'
import { Input } from '@/ui/input'
import {
	Search,
	Calculator,
	Receipt,
	Star,
	Menu,
	ShoppingCart,
} from 'lucide-react'
import { Sheet, SheetTrigger, SheetContent } from '@/ui/sheet'

export default async function Header() {
	const { title } = await getSite()

	const SearchComponent = () => (
		<div className="relative w-full md:w-auto">
			<Input
				type="search"
				placeholder="Search"
				className="w-full border-gray-700 bg-transparent pl-10 md:w-[300px]"
			/>
			<Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
		</div>
	)

	const MetalPrices = () => (
		<div className="w-full overflow-x-auto">
			<div className="flex min-w-max">
				<div className="flex-none border-r border-gray-700 p-2">
					<p className="text-[14px] font-bold">Gold</p>
					<p className="text-[14px] font-bold">Silver</p>
				</div>
				{Array(4)
					.fill(0)
					.map((_, i) => (
						<div
							key={i}
							className="flex-none border-r border-gray-700 p-2 last:border-r-0"
						>
							<p className="text-[14px] font-bold">
								$1,999 <span className="text-xs text-gray-500">/oz</span>
							</p>
							<p className="text-[14px] font-bold">
								$32 <span className="text-xs text-gray-500">/oz</span>
							</p>
						</div>
					))}
			</div>
		</div>
	)

	return (
		<header className="bg-[#181515] text-white">
			{/* Mobile Navigation */}
			<div className="md:hidden">
				<div className="container mx-auto px-4">
					<div className="py-4 text-center">
						<button className="w-full rounded-full bg-[#EAC463] px-6 py-3 font-semibold text-black">
							Subscribe for special offers
						</button>
					</div>

					<div className="flex items-center justify-between py-4">
						<Sheet>
							<SheetTrigger asChild>
								<Button variant="ghost" size="icon" className="text-white">
									<Menu className="h-6 w-6" />
								</Button>
							</SheetTrigger>
							<SheetContent
								side="left"
								className="w-[300px] border-r-0 bg-[#181515] text-white"
							>
								<nav className="mt-8 flex flex-col space-y-4">
									<Link
										href="/"
										className="font-serif text-lg font-medium transition-colors hover:text-[#EAC463]"
									>
										{title}
									</Link>
									<Navigation />
								</nav>
							</SheetContent>
						</Sheet>

						<Link href="/" className="font-serif text-2xl font-bold">
							{title}
						</Link>

						<div className="flex items-center space-x-4">
							<Button variant="ghost" size="icon" className="text-white">
								<Search className="h-6 w-6" />
							</Button>
							<div className="relative">
								<ShoppingCart className="h-6 w-6" />
								<span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
									3
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Desktop Navigation */}
			<div className="hidden md:block">
				<div className="border-b border-gray-700">
					<div className="section mx-auto px-4 py-4">
						<div className="flex items-center justify-between">
							<div className="w-1/3">
								<MetalPrices />
							</div>
							<div className="w-1/3 text-center">
								<Link href="/" className="font-serif text-[26px] font-bold">
									{title}
								</Link>
							</div>
							<div className="flex w-1/3 justify-end space-x-4">
								<Button variant="ghost" size="sm" className="gap-2">
									<Calculator className="h-8 w-8" />
									<span className="hidden xl:inline">Calculator</span>
								</Button>
								<Button variant="ghost" size="sm" className="gap-2">
									<Star className="h-8 w-8" />
									<span className="hidden xl:inline">Top 10</span>
								</Button>
								<Button variant="ghost" size="sm" className="gap-2">
									<Receipt className="h-8 w-8" />
									<span className="hidden xl:inline">Gold Dealers</span>
								</Button>
							</div>
						</div>
					</div>
				</div>
				<div className="border-b border-gray-700">
					<div className="section mx-auto px-4 py-4">
						<div className="flex items-center justify-between">
							<nav className="flex-1">
								<Navigation />
							</nav>
							<div className="flex items-center space-x-4">
								<SearchComponent />
								<button className="whitespace-nowrap rounded-lg bg-[#EAC463] px-5 py-2 font-semibold text-[#181515]">
									Subscribe for special offers
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</header>
	)
}
