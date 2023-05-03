'use client'
import NavBar from '@/components/NavBar'

export default function FourOhFour () {
  return (
    < >
      <NavBar dark />
      <div className='min-h-[calc(100vh-4rem-367px)] flex flex-col justify-center items-center text-center'>
        <h1 className="font-bold" >404 - Page Not Found</h1>
        <p>El error 404 indica que una página que buscas no puede ser encontrada.</p>
        <p>Por favor, rediríjase a una de nuestras páginas haciendo click en el los enlaces de la barra de navegación</p>
      </div>
    </>
  )
}
