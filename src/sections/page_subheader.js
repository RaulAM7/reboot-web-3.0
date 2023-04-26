import Button from '@/components/Button.js'

export default function PageSubHeader () {
  return (
    <div className="bg-white w-full">
      <div className="wrapper flex flex-col lg:flex-row lg:h-[600px]">

        {/* TEXT LEFT */}
        <div className="py-6 pl-0 pr-4
          lg:pb-56 lg:pt-36 lg:flex-1">
          <div className="max-w-2xl lg:mx-0">

            <h1 className="font-bold tracking-tight text-gray-900 mt-6
              text-4xl sm:text-5xl">
              From amateur to professional in tech & design
            </h1>
            <p className="mt-6 text-lg leading-7 text-gray-600">
              At reboot.academy our goal is to deliver a distinctive skill set to provide music producers with the ability to write their own music at industry standard.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Button text="Reserva tu plaza"></Button>
            </div>
          </div>
        </div>

        {/* IMAGE RIGHT */}
        <div className="w-[100%] max-lg:h-[250px] lg:flex-1" style={{
          backgroundImage: 'url(/page_header1.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        </div>
      </div>
    </div>
  )
}
