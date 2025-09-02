import { GoogleTagManager } from '@next/third-parties/google'
import type { Metadata } from 'next'
import SkipToContent from '@/ui/SkipToContent'
import Announcement from '@/ui/Announcement'
import Header from '@/ui/header'
import Footer from '@/ui/footer'
import { draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity'
import { Analytics } from '@vercel/analytics/react'
import '@/styles/app.css'
import '../app/globals.css'
const REVALIDATE_INTERVAL = 60

export const metadata: Metadata = {
	icons: {
		icon: `https://fav.farm/🖤`,
	},
}

import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
const inter = Inter({ subsets: ['latin'] })

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<GoogleTagManager gtmId="" />

			<body
				className={cn(
					inter.className,
					'flex min-h-screen flex-col bg-canvas text-ink',
				)}
			>
				<SkipToContent />
				<Announcement />
				<Header />
				<main id="main-content" tabIndex={-1} className="flex grow flex-col">
					{children}
				</main>
				<Footer />

				<Analytics />
				{(await draftMode()).isEnabled && <VisualEditing />}
			</body>
		</html>
	)
}
export const revalidate = REVALIDATE_INTERVAL
