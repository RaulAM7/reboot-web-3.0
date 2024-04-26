import './CalendlyButton/CalendlyButton.css'
import { v4 as id } from 'uuid'

import { useState } from 'react'
import useLanguage from '@/hooks/useLanguage'

/* import { I18N } from '@/i18n' */

export default function KitDigitalInfo ({ text, className, moreInfo, title, segments, duration }) {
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
                <h1 className='text-black font-extrabold text-3xl md:text-5xl pb-2'>{I18N.misc.kitD.help}</h1>
                {
                  segments.map((s) => (
                    <div key={id()}>
                      <h1 className='text-black text-2xl font-bold'>{s.title}</h1>
                      <h1 className='text-black text-2xl'>{s.price}</h1>
                    </div>
                  ))
                }
                <div className='text-gray-900 border-b border-gray-900/10 pb-2 pt-2'></div>
                <h1 className="text-black font-extrabold text-2xl md:text-5xl pb-2 pt-4">{title}</h1>
                {moreInfo.map((m) => (
                  <div
                    key={id()}
                    className="text-gray-900 pb-2 flex-column"
                  >
                    <h1 className="text-gray-900 text-2xl font-bold ls:text-lg">
                      {m.heading}
                    </h1>
                    <p className="text-gray-900 text-2xl ls:text-lg">{m.text}</p>
                  </div>
                ))}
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
