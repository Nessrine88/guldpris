import type React from 'react'
import { CiViewList } from 'react-icons/ci'
import { FaCircleCheck } from 'react-icons/fa6'

interface EssentialsListProps {
	title: string
	essentials: string[]
}

const EssentialsList: React.FC<EssentialsListProps> = ({
	title,
	essentials,
}) => {
	return (
		<div className="mx-4 my-16 max-w-3xl rounded-lg bg-[#fcfcfd] p-4 shadow-lg sm:mx-auto sm:my-10 sm:p-6 md:mt-16">
			<div className="w-full">
				<div className="flex items-center gap-3 py-3 sm:py-5">
					<CiViewList className="h-6 w-6 text-gray-700 md:h-8 md:w-8" />
					<h2 className="text-lg font-bold text-[#181515] md:text-xl">
						{title}
					</h2>
				</div>

				<ul className="space-y-4 pb-6 text-sm leading-6 sm:pb-10 md:text-base">
					{essentials.map((essential, index) => (
						<li key={index} className="flex items-start gap-3">
							<FaCircleCheck className="mt-1 h-4 w-4 flex-shrink-0 text-[#EAC463] md:h-5 md:w-5" />
							<span className="text-sm text-[#181515] md:text-base">
								{essential}
							</span>
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}

export default EssentialsList
