type Lang = 'en' | 'da'

export default process.env.NODE_ENV === 'development' ||
	process.env.ENABLE_PREVIEW === 'true'

export const lang: Lang = (process.env.OUTPUT_LANG || 'en') as Lang
export const locale = lang === 'en' ? 'en-US' : 'da-DK'
export const currency = lang === 'en' ? 'USD' : 'DKK'
