'use client'
// import NavBar from '@/components/NavBar'
import useLanguage from '@/hooks/useLanguage'

export default function FourOhFour () {
  const { I18N } = useLanguage()

  return (
    <>
      {/* <NavBar dark /> */}
      <div className='min-h-[40vh] flex flex-col justify-center items-center text-center'>
        <h1 className='font-bold text-2xl '>{I18N.misc.not.title}</h1>
        <p>{I18N.misc.not.error}</p>
        <br />
        <p>
          Ir a <a href='https://reboot.academy'>Reboot Academy</a>
        </p>
      </div>
    </>
  )
}
