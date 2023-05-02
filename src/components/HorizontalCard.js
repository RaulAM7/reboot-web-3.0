import Icon from '@/components/Icon.js'

export default function HorizontalCard ({ icon, text }) {
  return (
    <>
      <div className="flex border border-gray-300 md:border-black h-[80px]">
        <div className="bg-black h-[79px] min-w-[79px] flex justify-center items-center text-primary">
          <Icon icon={ icon } className='h-[30px]'/>
        </div>
        <div className="flex items-center pl-3">
          { text }
        </div>
      </div>
    </>
  )
}
