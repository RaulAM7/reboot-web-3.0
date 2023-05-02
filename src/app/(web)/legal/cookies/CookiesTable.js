'use client'
import React from 'react'
import { v4 as id } from 'uuid'

function CookiesTable ({ cookieTypes }) {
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
    <div className="mt-6 mb-6 sm:text-[20px]/[20px] text-[16px]/[16px]">
      <table className="border-spacing-y-2 border-collapse " >
        <thead>
          <tr className="border-transparent border-b-black/60 border-2  ">
            <th className="pb-6 pt-6">Nombre</th>
            <th>Duración</th>
            <th>Usabilidad</th>
          </tr>
        </thead>
        <tbody>
          {generateTableRows()}
        </tbody>
      </table>
    </div>
  )
}

export default CookiesTable
