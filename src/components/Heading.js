import { forwardRef } from 'react'

const Heading = forwardRef(function Heading ({ text }, ref) {
  return (
    <div ref={ ref } className="bg-black">
      <div className="wrapper">
        <div className="bg-black h-14 lg:h-[72px] flex items-center">
          <h2 className="bg-black text-white text-lg md:py-2 font-medium uppercase">{text}</h2>
        </div>
      </div>
    </div>
  )
})

export default Heading
