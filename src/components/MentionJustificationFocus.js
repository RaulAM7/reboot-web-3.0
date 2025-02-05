import { useTranslation } from 'react-i18next'
import Heading from './Heading'
export default function MentionJustificationFocus () {
  const { t } = useTranslation('')

  return (
    <div className='w-full'>
      <Heading text={t('focusMention.title')} />
      <div className=' bg-white paddingBody px-6 py-6 md:py-14'>
        <div
          className='
          flex flex-col xl:flex-row items-center gap-6 lg:gap-16
          text-base md:text-xl font-normal text-black text-justify'
        >
          <div className='w-full xl:w-3/4  xl:p-0 text-base md:text-2xl'>
            {/* <h1
              className='hidden md:block text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6'
              dangerouslySetInnerHTML={{
                __html: t('focusMention.talent.title')
              }}
            ></h1> */}
            <div className='flex flex-col gap-4 leading-[1] md:leading-[1.3]'>
              <p className='font-normal text-black '>
                <span className='font-bold'>
                  {t('focusMention.talent.subtitle')}
                </span>
                {t('focusMention.talent.text')}
              </p>
              <div className='flex gap-2'>
                <p className='font-bold'>
                  {t('focusMention.name.title')}{' '}
                  <span className='font-normal'>
                    {t('focusMention.name.text')}
                  </span>
                </p>
              </div>
              <div className='flex gap-2'>
                <p className='font-bold'>
                  {t('focusMention.goal.title')}{' '}
                  <span className='font-normal'>
                    {t('focusMention.goal.text')}
                  </span>
                </p>
              </div>
              <div className='flex gap-2'>
                <p className='font-bold'>
                  {t('focusMention.result.title')}
                  <span className='font-normal'>
                    {t('focusMention.result.text')}
                  </span>
                </p>
              </div>
              <p className=''>{t('focusMention.funded.title')}</p>
            </div>
          </div>
          <img
            src='/gob-economíaLogo.png'
            alt='Logo Consejería de Economía, Conocimiento y Empleo del Gobierno de Canarias'
            className='w-48 md:w-64 xl:w-1/4 self-center xl:self-center'
          />
        </div>
      </div>
    </div>
  )
}
