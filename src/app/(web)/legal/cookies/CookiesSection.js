'use client'
import React from 'react'
import { v4 as id } from 'uuid'

function CookiesSection ({ sections }) {
  function generateSections () {
    const sectionsArray = sections.map(section => {
      return (
        <div key={id()}>
          <h2 className="font-bold sm:text-[30px]/[30px] mt-12 text-[25px]/[25px]  " key={id()}>{section.title}</h2>
          {section.texts.map(point => {
            if (Array.isArray(point)) {
              return (
                <ul className='mt-4' key={id()}>
                  {point.map(listElem => {
                    return (
                      <li className="sm:text-[20px]/[20px] mt-3 text-[16px]/[16px]" dangerouslySetInnerHTML={{ __html: listElem }} key={id()}>
                      </li>
                    )
                  })}
                </ul>
              )
            } else if (point.startsWith('<')) {
              return (
                <h3 className=" font-normal sm:text-[22px]/[22px] mt-10 text-[20px]/[20px]" key={id()} dangerouslySetInnerHTML={{ __html: point }}></h3>
              )
            } else {
              return (
                <p className=" font-normal sm:text-[20px]/[20px] mt-3 text-[16px]/[16px]" key={id()}>{point}</p>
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
