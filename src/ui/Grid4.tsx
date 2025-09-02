'use client'

type Reason = {
	number: number
	title: string
	description: string
}

type Grid4Props = {
	title: string
	description: string
	reasons: Reason[]
	theme: string // Use 'theme' instead of 'backgroundColor'
}

const getBackgroundColorClass = (theme: string): string => {
	switch (theme) {
		case 'dark':
			return 'bg-gray-800 text-white'
		case 'light':
			return 'bg-white text-gray-900'
		case 'grayLight':
			return 'bg-gray-100 text-gray-900'
		default:
			return 'bg-white text-gray-900'
	}
}

export default function Grid4({
	title,
	description,
	reasons,
	theme,
}: Grid4Props) {
	const backgroundColor = getBackgroundColorClass(theme) // Get the background color based on the theme

	return (
		<div className={`mx-auto my-28 w-full px-4 ${backgroundColor}`}>
			<div className="md:section mx-auto">
				<div className="mx-auto mb-10">
					<h1 className="mb-6 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
						{title}
					</h1>
					<p className="text-center text-base text-gray-600 sm:text-lg">
						{description}
					</p>
				</div>

				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
					{reasons.map((reason) => (
						<div
							key={reason.number}
							className="flex min-h-fit flex-col rounded-xl border bg-white p-6 shadow-md transition-all duration-300 ease-in-out hover:shadow-lg"
						>
							<div className="mb-5 flex items-center gap-4">
								<div className="flex-shrink-0">
									<div className="text-semibold flex h-10 w-10 items-center justify-center rounded-full bg-[#EAC463] p-2 text-[22px] text-lg font-bold text-white">
										{reason.number}
									</div>
								</div>
								<h3 className="text-base font-bold leading-6 md:text-lg">
									{reason.title}
								</h3>
							</div>
							<p className="text-sm leading-relaxed text-[#7A7572] sm:text-base">
								{reason.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
