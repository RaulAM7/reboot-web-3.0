'use client'
import React from 'react'
import { v4 as id } from 'uuid'

function CookiesSection ({ sections }) {
  function generateSections () {
    const sectionsArray = sections.map(section => {
      return (
        <div key={id()}>
          <h2
            className='font-bold text-[25px]/[25px] sm:text-[30px]/[30px] md:text-3xl mt-7'
            key={id()}
            dangerouslySetInnerHTML={{ __html: section.title }}

          />
          {section.texts.map((point) => {
            if (Array.isArray(point)) {
              return (
                <ul className='mt-4' key={id()}>
                  {point.map((listElem) => {
                    return (
                      <li
                        className='text-[16px]/[16px] sm:text-[20px]/[20px] mt-3 lg:text-xl '
                        dangerouslySetInnerHTML={{ __html: listElem }}
                        key={id()}
                      ></li>
                    )
                  })}
                </ul>
              )
            } else if (point.startsWith('<')) {
              return (
                <h3
                  className='text-[16px]/[16px] sm:text-[20px]/[20px] mt-4 lg:text-xl '
                  key={id()}
                  dangerouslySetInnerHTML={{ __html: point }}
                ></h3>
              )
            } else {
              return (
                <p
                  className='text-[16px]/[16px] sm:text-[20px]/[20px] mt-4 lg:text-xl '
                  key={id()}
                >
                  {point}
                </p>
              )
            }
          })}
        </div>
      )
    })
    return sectionsArray
  }

  return (
    <>{generateSections()}</>
  )
}

export default CookiesSection
