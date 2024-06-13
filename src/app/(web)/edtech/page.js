'use client'

import TopHeader from '@/components/TopHeader'
// import PageSubHeader from '@/sections/page_subheader.js'
import useLanguage from '@/hooks/useLanguage'

export default function Edtech () {
  const { I18N } = useLanguage()
  const edtech = I18N.edtech

  return (
    <>
      <TopHeader {...edtech.heading} />
      {/* <PageSubHeader {...edtech.subheader} /> */}
    </>
  )
}
