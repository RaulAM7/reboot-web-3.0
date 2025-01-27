import { v4 as id } from 'uuid'
import Icon from '@/components/Icon.js'

export default function CourseInfoDetails ({ items }) {
  return (
    <div className='bg-creme'>
      <div className='paddingBody  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 lg:gap-12 py-6 md:py-12 lg:py-12'>
        {items?.map((item) => (
          <div key={id()} className='flex justify-start items-center gap-4 courseInfoDetail'>
            <Icon
              icon={item.icon}
              className='text-primary w-8 h-8 lg:w-9 lg:h-9'
              strokeWidth={2}
            />
            <p className='text-xl md:text-2xl lg:text-3xl font-bold leading-[1] pl-3'>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
