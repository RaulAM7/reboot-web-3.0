'use client'
import React from 'react'
import { v4 as id } from 'uuid'
import { useTranslation } from 'react-i18next'

function CookiesTable ({ cookieTypes }) {
  const { t } = useTranslation()

  function generateTableRows () {
    const rowElements = cookieTypes.map(cookie => {
      return (
        <tr className=" border-transparent border-b-black/60 border-2  " key={id()}>
          <td className="pb-6 pt-6">{cookie.name}</td>
          <td className="sm:pr-6">{cookie.time}</td>
          <td>{cookie.use}</td>
        </tr>
      )
    })
    return rowElements
  }

  return (
    <div className='sm:text-[20px]/[20px] text-[16px]/[16px] my-6 lg:text-xl'>
      <table className='border-spacing-y-2 border-collapse '>
        <thead>
          <tr className='border-transparent border-b-black/60 border-2  '>
            <th className='pb-6 pt-6'>{t('misc.cookie.name')}</th>
            <th>{t('misc.cookie.duration')}</th>
            <th>{t('misc.cookie.usage')}</th>
          </tr>
        </thead>
        <tbody>{generateTableRows()}</tbody>
      </table>
    </div>
  )
}

export default CookiesTable
