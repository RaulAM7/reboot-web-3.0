import Button from '@/components/Button.js'

export default function PageHeader () {
  return (
    <>
      <div className='gradient absolute w-screen h-[700px] -z-10 top-0'></div>
      <main className="">
        <div className="wrapper relative">
          <div className='w-96 text-white py-20 ml-6'>
            <h1 className='text-7xl leading-[65px]'>Reinicia tu carrera</h1>
            <h2 className='mt-6 tracking-wide'>Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo como Desarrollador/a Web Full-Stack con el método Bootcamp de formación acelerada, intensiva y práctica, sin necesidad de conocimientos previos.</h2>
            <div className='flex mt-6 space-between'>
              <Button text="Reserva tu plaza" className='mr-4'></Button>
              <Button text="Pide cita" light></Button>
            </div>
          </div>
          <div className='invisible lg:visible'>
            <img src="page_header1.jpeg" alt="" width="250" height="250" className='absolute  right-10 top-10' />
            <img src="page_header2.jpeg" alt="" width="250" height="250" className='absolute  right-[350px] top-[200px]' />
          </div>
        </div>
      </main>
      <div className='absolute invisible lg:visible text-white text-[350px] left-[50%] font-black top-[300px] z-50 -translate-x-1/2 noselect'>
        <span className='text-primary'>Reboot</span><span className='text-secondary'>.academy</span>
      </div>
    </>
  )
}
