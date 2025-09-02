'use client'
import usePageData from '@/lib/usePageData'
import Modules from '@/ui/modules'

export default function GoldDealersPage() {
	const { page, loading, error } = usePageData('gold-dealer')

	if (loading) return <div>Loading...</div>
	if (error) return <div>{error}</div>

	return (
		<div>
			<Modules modules={page?.modules} />
		</div>
	)
}
