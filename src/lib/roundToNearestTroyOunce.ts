export default function roundToNearestTroyOunce(grams: number): string {
	const troyOunceInGrams = 31.1035
	const troyOunces = grams / troyOunceInGrams

	const troyOunceValues = [
		{ value: 1, label: '1oz' },
		{ value: 0.5, label: '1/2oz' },
		{ value: 0.25, label: '1/4oz' },
		{ value: 0.1, label: '1/10oz' },
	]

	let closest = troyOunceValues[0]

	for (const troyOunce of troyOunceValues) {
		if (
			Math.abs(troyOunces - troyOunce.value) <
			Math.abs(troyOunces - closest.value)
		) {
			closest = troyOunce
		}
	}

	return closest.label
}
