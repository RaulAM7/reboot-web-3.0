// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

export default function KitDigitalLogos ({ scrollToForm }) {
  const { I18N } = useLanguage()
  const { services } = I18N.kitDigital

  return (
    <>
      <div className="bg-white py-2">
        <div className="wrapper w-full h-auto py-6 flex items-center justify-around flex-wrap gap-6 md:gap-x-10">
          <img
            src={services.logos.logoImg}
            alt="Logos Institucionales"
            className="w-full h-full"
          />
          </div>
      </div>
    </>
  )
}
