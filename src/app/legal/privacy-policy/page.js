'use client'
import NavBar from '@/components/NavBar'
import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'

function Privacy () {
  const privacyPolicy = I18N.pages.legal.privacy_policy

  return (
    <>
      <NavBar dark />

      <div className="wrapper">
        <header >
          <h1 className="font-extrabold sm:text-[80px]/[65px] mt-16 text-[60px]/[45px]" >
            {privacyPolicy.title}
          </h1>
        </header>

        <main>
          {privacyPolicy.texts.map((section, index, array) => (
            <div key={id()} className={index === array.length - 1 ? 'mb-8' : ''} >
              <h2 className="font-bold sm:text-[30px]/[30px] mt-12 text-[25px]/[25px] " key={id()}>{section.title}</h2>
              {
                section.texts.map(point => (
                  <p className=" font-normal sm:text-[20px]/[20px] mt-3 text-[16px]/[16px]" key={id()}>{point}</p>
                ))
              }
            </div >
          ))}
        </main>
      </div>
    </>
  )
}

export default Privacy
