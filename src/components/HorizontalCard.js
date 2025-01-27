import Icon from '@/components/Icon.js'

export default function HorizontalCard ({ icon, text }) {
  return (
    <>
      <div className="flex">
        <div className=" h-[45px] md:h-[79px] min-w-[79px] flex justify-center items-center text-primary">
          <div className='h-[40px] w-[40px] flex justify-center items-center'>
            <Icon icon={icon} className='text-primary h-[36px]' />
          </div>
        </div>
        <div className="flex items-center pl-1 md:pl-3 font-normal text-xl md:text-xl lg:text-3xl">
          { text }
        </div>
      </div>
    </>
  )
}
