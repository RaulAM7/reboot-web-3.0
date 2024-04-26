'use client'
import NavBar from '@/components/NavBar'
import useLanguage from '@/hooks/useLanguage'
// import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'

function Privacy () {
  const { I18N } = useLanguage()
  const privacyPolicy = I18N.legal.privacy_policy

  return (
    <>
      <NavBar dark />

      <div className="wrapper">
        <header >
          <h1 className="font-extrabold mt-16 text-2xl" >
            {privacyPolicy.title}
          </h1>
        </header>

        <main>
          {privacyPolicy.texts.map((section, index, array) => (
            <div key={id()} className={index === array.length - 1 ? 'mb-8' : ''} >
              <h2 className="font-bold mt-12 text-xl" key={id()}>{section.title}</h2>
              {
                section.texts.map(point => (
                  <p className=" font-normal mt-3 " key={id()}>{point}</p>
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
