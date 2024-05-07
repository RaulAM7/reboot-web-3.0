import React from 'react'
// import useLanguage from '@/hooks/useLanguage'

const ToggleLanguage = ({ handleButton, checkStyle }) => {
  return (
    <div className="flex mb-2 ml-4 md:my-4">
      <button
        className={`rounded px-2 mr-2 ${checkStyle('Español')}`}
        onClick={() => handleButton('Español')}
      >
        ES
      </button>
      <button
        className={`rounded px-2 ${checkStyle('English')}`}
        onClick={() => handleButton('English')}>
        EN
      </button>
    </div>
  )
}

export default ToggleLanguage
