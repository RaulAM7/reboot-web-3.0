import { useTranslation } from 'react-i18next'
export default function MentionJustificationFocus () {
  const { t } = useTranslation('')

  return (
    <div className=' bg-primary 2xl:px-32 py-8 mt-12 pb-12'>
      <div className='wrapper'>
        <div className='flex flex-col xl:flex-row items-center gap-6 xl:gap-16 text-base md:text-xl font-normal leading-7 text-black text-justify '>
          <div className='w-full xl:w-3/4 p-2 xl:p-0'>
            <h1
              className='text-6xl md:text-7xl font-extrabold  tracking-tight text-gray-900 mb-4'
              dangerouslySetInnerHTML={{ __html: t('focusMention.talent.title') }}
            ></h1>
            <p className='text-base md:text-xl font-normal leading-7 text-black '>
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
            <p className='mt-3'>{t('focusMention.funded.title')}</p>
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
