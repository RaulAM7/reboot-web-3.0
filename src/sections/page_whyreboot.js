import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'

export default function PageWhyReboot () {
  return (
    <div className="wrapper">
      <h2 className='text-3xl text-center font-extrabold my-6'>¿Por qué Reboot?</h2>

      {/* View for Mobile -- Carousel  */}
      <div className='md:hidden max-md:flex flex-row overflow-x-auto gap-3 hideScrollBars px-6'>
        {I18N.whyReboot.map((why, idx) => (
          <div key={id()} className='bg-black text-white p-6 mb-6 min-w-[250px]'>
            <span className='block text-secondary font-black text-3xl mb-3'>{idx + 1}</span>
            <span className='font-semibold'>{why}</span>
          </div>
        ))}
      </div>

      {/* View for MD and LG  */}
      <div className='hidden md:block columns-3 max-lg:mx-6'>
        {I18N.whyReboot.map((why, idx) => (
          <div key={id()} className='bg-black text-white p-6 mb-6'>
            <span className='block text-secondary font-black text-3xl mb-3'>{idx + 1}</span>
            <span className='font-semibold'>{why}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
