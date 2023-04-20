import Button from '@/components/Button.js'

export default function CursosHeader () {
  return (
    <>
      <div className='gradient absolute w-screen h-[700px] -z-10 top-0'></div>
      <main className="">
        <div className="wrapper flex py-20">
          <div className='w-96 text-white ml-6'>
            <h1 className='text-6xl sm:text-7xl leading-[65px] my-2 text-primary'>Bootcamps</h1>
            <h1 className='text-6xl sm:text-7xl leading-[65px] my-2'>Formación</h1>
            <h1 className='text-6xl sm:text-7xl leading-[65px]'>acelerada</h1>
            <h2 className='mt-6 tracking-wide'>Fórmate en las profesiones más demandadas del mundo y consigue tu primer empleo como Desarrollador/a Web Full-Stack con el método Bootcamp de formación acelerada, intensiva y práctica, sin necesidad de conocimientos previos.</h2>
            <div className='flex mt-6 space-between'>
              <Button text="Escoge tu bootcamp" className='mr-4'></Button>
            </div>
          </div>
          <div className='invisible lg:visible ml-40'>
            <img src="page_header1.jpeg" alt=""className='absolute' />
          </div>
        </div>
      </main>
    </>
  )
}
