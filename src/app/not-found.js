'use client'
import NavBar from '@/components/NavBar'
import { useTranslation } from 'react-i18next'
import '../../i18n.js'

export default function FourOhFour () {
  const { t } = useTranslation('index')
  return (
    <>
      <NavBar dark />
      <div className='min-h-[40vh] flex flex-col justify-center items-center text-center'>
        <h1 className='font-bold text-2xl '>{t('misc.not.title')}</h1>
        <p>{t('misc.not.error')}</p>
        <br />
        <p>
         {t('misc.buttons.go')} <a href='https://reboot.academy/'>Reboot Academy</a>
        </p>
      </div>
    </>
  )
}
