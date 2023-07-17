'use client'
import Script from 'next/script'
import './CalendlyButton.css'

const openCalendly = () => {
  window.Calendly.initPopupWidget({ url: 'https://calendly.com/reboot-academy/reboot-talent' })
  return false
}

export default function CalendlyButton ({ text, light, black, secondary, className, narrow }) {
  if (light) {
    className += ' bg-white'
  } else if (black) {
    className += ' bg-black text-white'
  } else if (secondary) {
    className += ' bg-secondary text-white'
  } else {
    className += ' bg-primary'
  }

  if (narrow) className += ' h-10 px-4'
  else className += ' h-14 px-6'
  return (
    <>
      <Script src="https://assets.calendly.com/assets/external/widget.js" />

      <button
        type="button"
        className={`${className} text-center text-lg md:text-xl font-bold shadow-sm text-black`}
        onClick={openCalendly}>{text}</button>
    </>
  )
}
