import { I18N } from '@/i18n'

export default function KitDigitalLogos ({ scrollToForm, background }) {
  const { services } = I18N.kitDigital

  const generateBackground = () => {
    return background
      ? 'bg-gray-300'
      : 'bg-white'
  }

  return (
    <>
      <div className={`${generateBackground()} py-2`}>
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
