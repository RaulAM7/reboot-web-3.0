'use client'
import { useEffect } from 'react'

import NavBar from '@/components/NavBar'

export default function FourOhFour () {
  useEffect(() => {
    setTimeout(() => {
      window.history.replaceState({}, '', '/')
      window.location.reload()
    }, 5000)
  }, [])

  return (
    < >
      <NavBar dark />
      <div className='min-h-[40vh] flex flex-col justify-center items-center text-center'>
        <h1 className="font-bold text-2xl " >404 - Page Not Found </h1>
        <p>El error 404 indica que una página que buscas no puede ser encontrada.</p>
        <br />
        <p>En 5 segundos serás redirigido a nuestra página de inicio</p>
      </div>
    </>
  )
}
