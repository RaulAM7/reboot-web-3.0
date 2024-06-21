'use client'

// import { useState } from 'react'
import TopHeader from '@/components/TopHeader'
import EdTechSubHeader from '@/sections/edtech_subheader.js'
import EdtechTry from '@/sections/edtech_try'
import useLanguage from '@/hooks/useLanguage'

export default function Edtech () {
  const { I18N } = useLanguage()
  const edtech = I18N.edtech
  // const [formVisible, setVisible] = useState(false)

  return (
    <>
      <TopHeader
        {...edtech.heading}
        small
      />
      <EdTechSubHeader {...edtech.subheader} />
      <EdtechTry {...edtech.try} />
    </>
  )
}
