import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'
import { v4 as id } from 'uuid'

export default function PageHeader ({ title, text, button1, button2 }) {
  return (
    <div className='h-[720px] md:h-[700px] lg:h-[700px] bg-black opacity-[0.99]'>
      <NavBar />
      <div className='
        gradient absolute w-screen -z-10 top-0
        h-[720px] md:h-[700px]
      '></div>

      <main>
        <div className="wrapper relative">
          {/* TEXT LEFT */}
          <div className='w-96 md:w-[36rem] text-white py-16 md:py-10'>
            <h1 className='text-6xl md:text-7xl leading-[65px]'>{title}</h1>
            {text && text.map(p =>
              <h2
                key={id()}
                className='text-md md:text-lg mt-6 mr-14 font-thin'>
                {p}
              </h2>
            )}

            <div className='flex mt-6 space-between gap-5'>
              <Button text={button1}></Button>
              <Button text={button2} light></Button>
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
        absolute block font-black z-40 noselect
        left-[50%] -translate-x-1/2
        text-[150px] md:text-[300px] lg:text-[380px]
        top-[590px] md:top-[450px] lg:top-[410px]'>
        <span className='text-primary font-nueu-machina'>Reboot</span><span className='text-secondary font-nueu-machina'>.academy</span>
      </div>
    </div>
  )
}
