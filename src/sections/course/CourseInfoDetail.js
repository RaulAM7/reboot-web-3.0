import { v4 as id } from 'uuid'
import Icon from '@/components/Icon.js'

export default function CourseInfoDetails ({ items }) {
  return (
    <div className='paddingBody bg-white grid md:grid-cols-2 gap-6 lg:gap-12 py-6 md:py-12 lg:py-20'>
      {items?.map((item) => (
        <div
          key={id()}
          className='flex items-center gap-4 courseInfoDetail'
        >
          <Icon icon={item.icon} className='text-primary w-9 h-9' />
          <p className='text-md lg:text-4xl font-thin tracking-wider pl-3'>
            {item.text}
          </p>
        </div>
      ))}
    </div>
  )
}
