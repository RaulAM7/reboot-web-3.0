import { I18N } from '@/i18n'

export default function KitDigitalLogos ({ scrollToForm }) {
  const { backgroundImage, services } = I18N.kitDigital

  return (
    <>
      <div className="bg-white">
        <div className="pt-6 pb-3 text-center text-black font-bold">
          {services.logos.title}
        </div>
        <div className="wrapper md:w-4/5 py-6 flex items-center justify-around flex-wrap gap-6 md:gap-x-10">
            <img
                src={backgroundImage}
                alt="Logos Institucionales"
                className="w-full h-full"
            />
        </div>
      </div>
    </>
  )
}
