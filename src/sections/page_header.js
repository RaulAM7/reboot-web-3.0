import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'

export default function PageHeader () {
  return (
    <div className='h-[720px] md:h-[700px] lg:h-[700px]'>
      <NavBar />
      <div className='
        gradient absolute w-screen -z-10 top-0
        h-[720px] md:h-[700px] lg:h-[770px]
      '></div>

      <main>
        <div className="wrapper relative">
          {/* TEXT LEFT */}
          <div className='w-96 md:w-[28rem] text-white py-16 md:py-10'>
            <h1 className='text-6xl md:text-7xl leading-[65px]'>Reinicia tu carrera</h1>
            <h2 className='text-lg md:text-xl mt-6 mr-14 font-thin'>Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo como Desarrollador/a Web Full-Stack con el método Bootcamp de formación acelerada, intensiva y práctica, sin necesidad de conocimientos previos.</h2>
            <div className='flex mt-6 space-between gap-5'>
              <Button text="Reserva tu plaza"></Button>
              <Button text="Pide cita" light></Button>
            </div>
          </div>

          {/* IMAGES RIGHT */}
          <div className='hidden lg:block'>
            <img src="/page_header1.jpeg" alt="" width="350" height="350" className='absolute right-10 top-10' />
            <img src="/page_header2.jpeg" alt="" width="350" height="350" className='absolute right-[200px] top-[300px]' />
          </div>
        </div>
      </main>

      {/* REBOOT.ACADEMY GIGANTE */}
      <div className='
        absolute block font-black z-50 noselect
        left-[50%] -translate-x-1/2
        text-[150px] md:text-[300px] lg:text-[380px]
        top-[570px] md:top-[400px] lg:top-[350px]'>
        <span className='text-primary font-nueu-machina'>Reboot</span><span className='text-secondary font-nueu-machina'>.academy</span>
      </div>
    </div>
  )
}
