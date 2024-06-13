'use client'

// import { useState } from 'react'
import TopHeader from '@/components/TopHeader'
// import PageSubHeader from '@/sections/page_subheader.js'
import useLanguage from '@/hooks/useLanguage'

export default function Edtech () {
  const { I18N } = useLanguage()
  const edtech = I18N.edtech
  // const [formVisible, setVisible] = useState(false)

  return (
    <>
      <TopHeader
        {...edtech.heading}
        // setVisible={setVisible}
      />
      {/* <PageSubHeader {...edtech.subheader} /> */}
    </>
  )
}
