import { v4 as id } from 'uuid'
// import HorizontalCard from '@/components/HorizontalCard'

// import { I18N } from '@/i18n'
import { useTranslation } from 'react-i18next'
import HiringButton from '@/components/HiringButton'
import Heading from '@/components/Heading'
import Image from 'next/image'

export default function TalentSubheader () {
  const { t } = useTranslation('index')
  const { title, text, button, categories } = t('talent.subheader', {
    returnObjects: true
  })

  return (
    <>
      <Heading text={t('misc.profiles')} />
      <div className='bg-creme w-full'>
        <div className='paddingBody px-6 py-12 lg:py-14'>
          <h2
            className='text-6xl lg:text-[80px] font-extrabold text-gray-900 whitespace-pre-wrap break-keep'
            dangerouslySetInnerHTML={{ __html: title }}
          ></h2>
          <div className='mt-6 text-base md:text-2xl font-normal leading-1 text-justify'>
            {text &&
              text.map((t) => (
                <p
                  key={id()}
                  className='md:mb-4'
                  dangerouslySetInnerHTML={{ __html: t }}
                ></p>
              ))}
          </div>
          <div className='flex flex-col sm:flex-row sm:flex-wrap items-center sm:justify-center lg:flex-row lg:justify-evenly gap-4 md:gap-6 py-7 lg:py-14'>
            {categories &&
              categories.map((c) => (
                <div
                  key={id()}
                  className='relative flex items-end font-extrabold rounded-2xl w-full h-[292px] sm:w-[48%] md:w-[30%] lg:w-[242px] md:h-[200px] lg:h-[222px] text-xl text-white bg-cover bg-center'
                >
                  <div className='absolute inset-0'>
                    <Image
                      src={c.imgSrc}
                      alt={c.name}
                      fill
                      className='object-cover rounded-2xl'
                      quality={80}
                      sizes='(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 242px'
                    />
                    <div className='absolute inset-0 bg-gray-900 opacity-50 rounded-2xl'></div>
                  </div>
                  <span className='relative z-10 p-6'>{c.name}</span>
                </div>
              ))}
          </div>
          <div className='hidden md:flex justify-center'>
            <HiringButton text={button.text} />
          </div>
        </div>
      </div>
    </>
  )
}
