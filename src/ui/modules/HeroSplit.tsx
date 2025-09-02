'use client'

import { PortableText } from '@portabletext/react'
import Pretitle from '@/ui/Pretitle'
import CTAList from '@/ui/CTAList'
import Img from '@/ui/Img'
import { cn } from '@/lib/utils'
import '../../app/globals.css'

export default function HeroSplit({
  pretitle,
  content,
  ctas,
  image,
  theme,
  sectionClassName,
  page,
}: Partial<{
  pretitle: string
  content: any
  ctas: Sanity.CTA[]
  image: Sanity.Image & { onRight?: boolean }
  theme: 'dark' | 'light' | 'grayLight'
  sectionClassName: 'section' | 'full' | ''
  page?: 'home' | string
}>) {
  const classNames = getThemeClassNames(theme, page)
  const width = getSectionClassNames(sectionClassName)

  return (
    <section className={cn(
      width?.section,
      classNames?.section,
      'py-10 px-4 transition-all duration-300  mx-auto md:px-8'
    )}>
      <div className={cn(
        'mx-auto grid  items-center gap-4 md:grid-cols-2 md:gap-8 px-10',
        sectionClassName === 'full' && 'w-full max-w-none'
      )}>
        {/* Image Section */}
        <figure
          className={cn(
            'relative w-full  overflow-hidden ',
            image?.onRight && 'md:order-1',
            'md:h-[500px] md:w-full max-w-1/2 justify-self-center'
          )}
        >
          <Img
            image={image}
            imageWidth={550}
            className="h-full w-full object-contain  rounded-lg"
          />
          <div
            className={`bg-radial-gradient-${theme} pointer-events-none absolute inset-0 opacity-20`}
          />
        </figure>

        {/* Content Section */}
        <div className={cn(
          'hero-content richtext flex flex-col justify-center space-y-6 max-w-1/2',
          'mx-auto '
        )}>
          <Pretitle className={cn(
            classNames?.pretitle,
            'text-[26px] md:text-4xl w-full tracking-wide'
          )}>
            {pretitle}
          </Pretitle>
          <div className=" w-full text-sm md:text-base leading-relaxed">
            <PortableText value={content} />
          </div>
          <CTAList
            ctas={ctas}
            className="mt-8"
            ctaClassName={cn(
              'inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold',
              'transition-all duration-300 hover:shadow-lg',
              classNames?.cta
            )}
          />
        </div>
      </div>
    </section>
  )
}

const getThemeClassNames = (
  theme: string | undefined,
  page: string | undefined,
): { [key: string]: string } | null => {
  switch (theme) {
    case 'dark':
      if (page === 'home') {
        return {
          section: 'text-white my-16 max-w-screen-xl -py-10 mx-auto px-16 rounded-3xl bg-ink shadow-2xl',
          cta: 'bg-gold text-white hover:bg-yellow-600',
          pretitle: 'text-white',
        }
      }
      return {
        section: 'bg-ink text-white md:p-12 rounded-xl',
        cta: 'bg-gold text-white hover:bg-yellow-600',
        pretitle: 'text-white',
      }
    case 'light':
      return {
        section: 'bg-canvas text-ink',
        cta: 'bg-ink text-white hover:bg-gray-800',
        pretitle: 'text-ink',
      }
    case 'grayLight':
      return {
        section: 'bg-[#F5F7FA] text-ink',
        cta: 'bg-ink text-white hover:bg-gray-800',
        pretitle: 'text-ink',
      }
    default:
      return null
  }
}

const getSectionClassNames = (
  sectionClassName: string | undefined,
): { [key: string]: string } | null => {
  switch (sectionClassName) {
    case 'section':
      return { section: 'section mx-auto' }
    case 'full':
      return { section: 'w-full' }
    default:
      return null
  }
}