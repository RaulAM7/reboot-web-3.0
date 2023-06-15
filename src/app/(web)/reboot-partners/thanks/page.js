import ThanksHeader from '@/sections/thanks_header'
import Link from 'next/link'
import Button from '@/components/Button'

export default function ThanksPage () {
  return (
    <>
      <ThanksHeader
        title="Muchas gracias"
        desc="Muchas gracias por confiar en Reboot Academy. Nuestra misión es proporcionar a empresas como la tuya el talento que necesitan y potenciar los conocimientos y habilidades de los equipos. Nos pondremos en contacto contigo muy pronto."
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
