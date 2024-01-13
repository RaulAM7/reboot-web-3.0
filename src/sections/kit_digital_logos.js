import { I18N } from '@/i18n'

export default function KitDigitalLogos ({ scrollToForm }) {
  const { services } = I18N.kitDigital

  return (
    <>
      <div className="bg-white">
        <div className="pt-6 pb-3 text-center text-black font-bold">
          {services.logos.title}
        </div>
        <div className="wrapper md:w-4/5 py-6 flex items-center justify-around flex-wrap gap-6 md:gap-x-10">
          <div>
          <img
            src={services.logos.logoImgGob}
            alt="Logos Institucionales"
            className="w-full h-full"
          />
          </div>
          <div>
          <img
            src={services.logos.logoImg}
            alt="Logos Institucionales"
            className="w-full h-full"
          />
          </div>
        </div>
      </div>
    </>
  )
}
