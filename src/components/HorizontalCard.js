import Icon from '@/components/Icon.js'

export default function HorizontalCard ({ icon, text }) {
  return (
    <>
      <div>
        <div className='flex justify-start items-start lg:p-5 gap-6'>
          <div className='flex justify-center items-center'>
            <Icon icon={icon} className='text-primary w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12' />
          </div>
          <div className='text-black pl-1 md:pl-3 font-bold text-xl md:text-xl lg:text-3xl'>
            {text}
          </div>
        </div>
      </div>
    </>
  )
}
