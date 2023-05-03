import Icon from '@/components/Icon.js'

export default function HorizontalCard ({ icon, text }) {
  return (
    <>
      <div className="flex md:border border-gray-300 md:border-black md:h-[80px]">
        <div className=" md:bg-black h-[45px] md:h-[79px] min-w-[79px] flex justify-center items-center text-primary">
          <div className='rounded-full bg-gray-800 md:bg-black h-[40px] w-[40px] flex justify-center items-center'>
            <Icon icon={icon} className='text-primary h-[20px]'/>
          </div>
        </div>
        <div className="flex items-center pl-1 md:pl-3 font-medium">
          { text }
        </div>
      </div>
    </>
  )
}
