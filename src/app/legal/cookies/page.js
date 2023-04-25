'use client'
import { useState } from 'react'
import { I18N } from '@/i18n'
import CookiesSection from './CookiesSection'
import CookiesTable from './CookiesTable'
import Button from '@/components/Button'

function Cookies () {
  const [cookies] = useState(I18N.legal[0].cookies)

  return (
    <div className="wrapper">
      <header >
        <h1 className="font-extrabold sm:text-[80px]/[65px] mt-16 text-[60px]/[45px] " >{cookies.title}</h1>
      </header>
      <main>
        <CookiesSection sections={cookies.texts} />
      </main>
      <section>
        <CookiesTable cookieTypes={cookies.cookies} />
      </section>
      <Button className="mb-8" text="Gestionar Cookies"></Button>
    </div>
  )
}

export default Cookies
