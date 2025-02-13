import { forwardRef } from 'react'

const Heading = forwardRef(function Heading ({ text }, ref) {
  return (
    <div ref={ref} className='bg-black'>
      <div className='paddingBody px-6'>
        <div className='bg-black h-14 lg:h-[72px] flex items-center'>
          <h2
            className='bg-black text-white text-xl sm:text-2xl md:text-3xl md:py-2 font-bold uppercase'
            dangerouslySetInnerHTML={{ __html: text }}
          >
          </h2>
        </div>
      </div>
    </div>
  )
})

export default Heading
