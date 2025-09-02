import plugin from 'tailwindcss/plugin'
import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./src/app/**/*.{js,ts,jsx,tsx}',
		'./src/ui/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			colors: {
				ink: '#000',
				canvas: '#fff',
				accent: '#000',
				gold: '#EAC463',
			},
			maxHeight: {
				fold: 'calc(100svh - var(--header-height))',
			},
			boxShadow: {
				'custom-light': '0 0 3em rgba(0, 0, 0, 0.1)',
				'custom-lighter-narrow': '0 0 1em rgba(0, 0, 0, 0.1)',
			},
		},
	},
	plugins: [
		plugin(function ({ addVariant }) {
			addVariant('header-open', 'body:has(#header-open:checked) &')
			addVariant('header-closed', 'body:has(#header-open:not(:checked)) &')
		}),
		require('tailwind-scrollbar')({ nocompatible: true }),
	],
	safelist: [
		{ pattern: /action.*/ },
		'ghost',
		{ pattern: /bg-radial-gradient-.*/ },
	],
}

export default config
