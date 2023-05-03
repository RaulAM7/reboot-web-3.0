import ThanksHeader from '@/sections/thanks_header'
import Link from 'next/link'
import Button from '@/components/Button'

export default function ThanksPage () {
  return (
    <>
      <ThanksHeader
        title="¡Muchas gracias!"
        desc="En las próximas 24 / 48 horas nuestro equipo de Admisiones se pondrá en contacto contigo para aclarar todas las preguntas que puedas tener sobre el bootcamp y contarte nuestras novedades mas recientes: nuevos cursos, becas, etc."
      />
      <div className="my-5 flex justify-center">
        <Link href="/" className='w-full flex justify-center'>
          <Button
            text="Volver"
            className="hover:bg-secondary w-1/5 h-16" />
        </Link>
      </div>
    </>
  )
}
