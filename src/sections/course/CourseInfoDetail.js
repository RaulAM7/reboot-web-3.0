import { v4 as id } from 'uuid'
import { ComputerDesktopIcon } from '@heroicons/react/24/outline'
export default function CourseInfoDetails ({ items }) {
  return (
    <div className='bg-white grid grid-cols-2 py-6'>
      { items.map(item => (
        <div
          key={id()}
          className='border-b last:border-0 flex items-center py-6 courseInfoDetail'
        >
          <ComputerDesktopIcon width={24} height={24} className='text-primary'/>
          <p className='text-2xl font-thin tracking-wider pl-3'>{item.text}</p>
        </div>
      ))
      }
    </div>
  )
}
