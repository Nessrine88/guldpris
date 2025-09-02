'use client'
import { useState } from 'react'
import { lang } from '@/lib/env'

export default function Highlight({ title, content, icon }: Sanity.Highlight) {
	const [isClicked, setIsClicked] = useState(false)

	const handleClick = () => {
		setIsClicked(!isClicked)
	}

	return (
		<div className="relative mt-2 flex max-h-fit flex-col items-center justify-center gap-2 py-4">
			<div className="group relative flex w-full flex-[0_0_auto] items-center justify-center gap-3 self-stretch">
				<div
					className={`relative ml-[-0.50px] h-px flex-1 grow border object-cover transition-colors group-hover:border-gold ${
						isClicked ? 'border-gold' : 'border-[#ECECEC]'
					}`}
				/>
				<div
					className={`relative inline-flex flex-[0_0_auto] items-center justify-center gap-2.5 rounded-full border border-solid bg-[#ECECEC] p-2.5 transition-colors group-hover:border-gold group-hover:bg-gold hover:border-gold hover:bg-gold ${
						isClicked ? 'border-gold bg-gold' : 'bg-[#ECECEC]'
					}`}
					onClick={handleClick}
				>
					{icon && (
						<div
							dangerouslySetInnerHTML={{ __html: icon }}
							className={`text-canvas transition-colors group-hover:bg-gold ${
								isClicked ? 'bg-gold' : ''
							}`}
						/>
					)}
				</div>
				<div
					className={`relative ml-[-0.50px] h-px flex-1 grow border object-cover transition-colors group-hover:border-gold ${
						isClicked ? 'border-gold' : 'border-[#ECECEC]'
					}`}
				/>
			</div>
			<h2 className="text-[22px]">{title[lang]}</h2>
			<p className="text-[#7A7572]">{content[lang]}</p>
		</div>
	)
}
