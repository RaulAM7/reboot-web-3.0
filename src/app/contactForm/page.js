// import Button from '@/components/Button'
// import TextInput from '@/components/TextInput'
// import EmailInput from '@/components/EmailInput'
// import PhoneInput from '@/components/PhoneInput'
// import SelectInput from '@/components/SelectInput'
// import TextAreaInput from '@/components/TextAreaInput'
// import CheckboxInput from '@/components/CheckboxInput'
import Link from 'next/link'

export default function ContactPage () {
  return (
    <form className='flex-column w-4/5 lg:w-3/5 m-auto'>
      <Link href='/'>
        <img className="m-auto my-10" src="/reboot_logo_dark.png" alt="Reboot Academy"></img>
      </Link>
      <div className="pt-10 pb-12 mb-10 bg-black">
        <h1 className="text-6xl sm:text-7xl leading-[65px] my-2 text-center text-primary">¡Hola!</h1>
        <h3 className="text-lg leading-6 text-gray-600 text-center text-white">
          Déjanos tus datos para poder ponernos en contacto contigo.
        </h3>
      </div>
   </form>
  )
}
