import './CalendlyButton/CalendlyButton.css'
import { v4 as id } from 'uuid'

import { useState } from 'react'

/* import { I18N } from '@/i18n' */

export default function KitDigitalInfo ({ text, className, moreInfo, title }) {
  const [showModal, setShowModal] = useState(false)

  // Close form when clicking outside
  const hideModal = (e) => {
    const form = document.getElementById('form-container')
    if (e.target === form) {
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
          <div id="form-container" className="fixed w-screen h-screen flex">
            <div className="bg-white p-[20px] rounded-lg flex-column w-full sm:w-4/5 lg:w-3/5 max-w-[800px] lg:min-w-[800px] m-auto z-20 overflow-y-scroll max-h-[95%]">
              <div className="flex flex-col justify-around">
                <h1 className="text-black font-extrabold text-3xl md:text-5xl">{title}</h1>
                {moreInfo.map((m) => (
                  <div
                    key={id()}
                    className="text-gray-900 border-b border-gray-900/10 pb-2 flex-column mb-10"
                  >
                    <h1 className="text-gray-900 text-xl font-bold ls:text-lg">
                      {m.heading}
                    </h1>
                    <p className="text-gray-900">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
