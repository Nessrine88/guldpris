import * as Icons from 'react-icons/fa'

type IconType = typeof Icons

/* Your icon name from database data can now be passed as prop */
export default function DynamicFaIcon({ name }: { [key: string]: string }) {
	const IconComponent = Icons[name as keyof IconType]

	if (!IconComponent) {
		// Return a default one
		return <Icons.FaBeer />
	}

	return <IconComponent />
}
