'use client'
import { useState } from 'react'
import { I18N } from '@/i18n'
import PrivacySection from './PrivacySection'

function Privacy () {
  const [privacyPolicy] = useState(I18N.legal[0].privacy_policy)

  return (
    <div className="wrapper">
      <header >
        <h1 className="font-extrabold sm:text-[80px]/[65px] mt-16 text-[60px]/[45px] " >{privacyPolicy.title}</h1>
      </header>
      <main>
        <PrivacySection sections={privacyPolicy.texts} />
      </main>
    </div>
  )
}

export default Privacy
