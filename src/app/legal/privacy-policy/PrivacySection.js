'use client'
import React from 'react'
import { v4 as id } from 'uuid'

function PrivacySection ({ sections }) {
  function generateSections () {
    const sectionsArray = sections.map((section, index, array) => {
      return (
        <div key={id()} className={index === array.length - 1 ? 'mb-8' : ''} >
          <h2 className="font-bold sm:text-[30px]/[30px] mt-12 text-[25px]/[25px]  " key={id()}>{section.title}</h2>
          {
            section.texts.map(point => {
              return (
                <p className=" font-normal sm:text-[20px]/[20px] mt-3 text-[16px]/[16px]" key={id()}>{point}</p>
              )
            })
          }
        </div >
      )
    })
    return sectionsArray
  }

  return (
    <>{generateSections()}</>
  )
}

export default PrivacySection
