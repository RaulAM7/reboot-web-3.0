import './CalendlyButton/CalendlyButton.css'
import { v4 as id } from 'uuid'

import { useState } from 'react'
import useLanguage from '@/hooks/useLanguage'
import Icon from './Icon'

/* import { I18N } from '@/i18n' */

export default function KitConsultingInfo ({ text, className, moreInfo, title, duration }) {
  const { I18N } = useLanguage()

  const [showModal, setShowModal] = useState(false)
  // Close form when clicking outside
  const hideModal = (e) => {
    const kit = document.getElementById('kit-container')
    if (e.target === kit) {
      setShowModal(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${className}`}
        onClick={() => setShowModal(!showModal)}
      >
        {text}
      </button>
      {showModal && (
        <div
          className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 z-50"
          onClick={hideModal}
        >
          <div id="kit-container" className="fixed w-screen h-screen flex">
            <div className="bg-white p-[20px] rounded flex-column w-5/6 lg:w-3/5 max-w-[800px] lg:min-w-[800px] overflow-y-scroll hideScrollBars m-auto z-20 max-h-[95%]">
              <div className="flex flex-col justify-around">
                <h1 className="text-black font-extrabold text-2xl md:text-5xl pb-2 pt-4">{title}</h1>
                <div className='grow flex flex-wrap justify-center gap-2 font-normal text-gray-600'>
                  {moreInfo && moreInfo.map(item => (
                    <div
                      key={id()}
                      className='w-full flex items-center py-4 border-b last:border-0'
                    >
                      <Icon className='text-primary w-7 h-7' />
                      <p
                        className='flex-1 text-black pl-3 md:text-xl'
                      >
                        { item.text }
                      </p>
                    </div>
                  ))}
                </div>
                <div className='text-gray-900 border-b border-gray-900/10 pb-2 pt-2'></div>
                <h1 className="text-black font-extrabold text-2xl md:text-5xl pb-2 pt-4">{I18N.misc.kitD.month }</h1>
                <h1 className='text-black text-2xl'>{duration}</h1>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
