import { v4 as id } from 'uuid'
import Icon from '@/components/Icon.js'

export default function CourseInfoDetails ({ items }) {
  return (
    <div className='bg-white grid md:grid-cols-2 py-3 md:py-6'>
      { items.map(item => (
        <div
          key={id()}
          className='border-b last:border-0 flex items-center py-4 md:py-6 courseInfoDetail'
        >
          <Icon icon={item.icon} className='text-primary w-7 h-7' />
          <p className='md:text-xl lg:text-2xl font-thin tracking-wider pl-3'>{item.text}</p>
        </div>
      )) }
    </div>
  )
}
