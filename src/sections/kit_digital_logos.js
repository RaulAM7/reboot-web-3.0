import { I18N } from '@/i18n'
export default function KitDigitalLogos ({ scrollToForm }) {
  const { backgroundImage } = I18N.kitDigital
  return (
    <>
      <img
        src={backgroundImage}
              alt='Logos Institucionales'
              className='w-full h-full'
      />
    </>
  )
}
