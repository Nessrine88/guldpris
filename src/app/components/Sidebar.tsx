'use client'
import RealTimeChart from './RealTimeChart'
import LittleSideBar from './LittleSideBar'

const Sidebar = () => {
	return (
		<div className="mt-8 h-auto min-h-[350px] w-full transition-all sm:mt-12 sm:w-full md:mt-16 md:w-[280px] lg:w-[300px] xl:w-[350px]">
			<div className="sticky top-4 sm:top-6">
				{/* On mobile: vertical layout, On tablet: horizontal layout, On desktop: vertical layout again */}
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:flex-col md:items-stretch md:gap-6">
					{/* Little sidebar takes full width on mobile, equal flex on tablet, full width on desktop */}
					<div className="w-full sm:flex-1 md:w-full">
						<LittleSideBar />
					</div>

					{/* Charts container - vertical on mobile/desktop, horizontal on tablet */}
					<div className="w-full rounded-lg border border-gray-100 bg-[#F8F8F8] shadow-sm sm:flex-1 md:w-full">
						<div className="p-3 sm:flex sm:items-center sm:gap-4 sm:p-4 md:block md:space-y-6 md:p-5">
							{/* First chart */}
							<div className="sm:flex md:flex-none">
								<RealTimeChart />
							</div>

							{/* Divider - horizontal on mobile/desktop, vertical on tablet */}
							<div className="mx-2 hidden h-[140px] w-px bg-gray-200 sm:block md:hidden"></div>
							<div className="block border-t border-gray-200 pt-3 sm:hidden sm:border-t-0 sm:pt-0 md:block md:border-t md:pt-4"></div>

							{/* Second chart */}
							<div className="pt-3 sm:flex-1 sm:pt-0 md:flex-none md:pt-0">
								<RealTimeChart />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Sidebar
