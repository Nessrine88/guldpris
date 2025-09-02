import { lang } from '@/lib/env'
import { useState } from 'react'

export default function FaqEntry({ entry }: { entry: Sanity.FaqEntry }) {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<div className="rounded-xl border bg-canvas" key={entry._key}>
			<div
				className="flex cursor-pointer items-center justify-between p-6"
				onClick={() => setIsOpen(!isOpen)}
			>
				<span className="pr-4 text-lg font-semibold md:text-xl">
					{entry.question[lang]}
				</span>
				<div
					className={`flex h-4 w-4 items-center justify-center rounded-full transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
				>
					<svg
						aria-hidden="true"
						fill="none"
						height="24"
						stroke="#606F7B"
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						viewBox="0 0 24 24"
						width="24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<polyline points="6 9 12 15 18 9"></polyline>
					</svg>
				</div>
			</div>
			<div
				className={`transition-max-height overflow-hidden duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}
			>
				<div className="p-6 pt-0">{entry.answer[lang]}</div>
			</div>
		</div>
	)
}
