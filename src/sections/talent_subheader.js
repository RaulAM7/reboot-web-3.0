import { v4 as id } from 'uuid'
// import HorizontalCard from '@/components/HorizontalCard'

// import { I18N } from '@/i18n'
import { useTranslation } from 'react-i18next'
import HiringButton from '@/components/HiringButton'

export default function TalentSubheader () {
  const { t } = useTranslation('index')
  const { title, text, button, categories } = t('talent.subheader', {
    returnObjects: true
  })

  return (
    <>
      <div className='bg-creme w-full'>
        <div className='paddingBody py-12 lg:py-14'>
          <h2
            className='text-6xl md:text-[80px] font-extrabold text-gray-900 '
            dangerouslySetInnerHTML={{ __html: title }}
          ></h2>
          <div className='mt-6 text-base md:text-2xl font-normal leading-1 text-justify'>
            {text &&
              text.map((t) => (
                <p
                  key={id()}
                  className='mb-6'
                  dangerouslySetInnerHTML={{ __html: t }}
                ></p>
              ))}
          </div>
          <div className='flex flex-row gap justify-between py-14'>
            {categories &&
              categories.map((c) => (
                <div
                  key={id()}
                  className='relative flex lg:flex-row justify-start items-end font-extrabold rounded-2xl lg:w-[242px] lg:h-[222px] text-xl text-white bg-cover bg-center'
                >
                  <div
                    style={{ backgroundImage: `url(${c.imgSrc})` }}
                    className='absolute inset-0 bg-cover bg-center rounded-2xl before:absolute before:inset-0 before:bg-gray-900 before:opacity-50 before:rounded-xl'
                  ></div>
                  <span className='relative z-10 p-6'>{c.name}</span>
                </div>
              ))}
          </div>
          <div className='flex justify-center'>
            <HiringButton text={button.text} />
          </div>
        </div>
      </div>
    </>
  )
}
