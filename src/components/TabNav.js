import { v4 as id } from 'uuid'
import { useContext } from 'react'
import { CourseContext } from '@/sections/course_info'

export default function TabNav ({ items }) {
  const { section, setSection } = useContext(CourseContext)

  function showStyles (current, idx) {
    const styles = 'px-6  py-4 border border-black text-3xl font-bold'

    return (current === idx ? `${styles} bg-black text-primary` : `${styles} bg-creme text-black`)
  }

  function handleClick (idx) {
    setSection(idx)
  }

  return (
    <div className='flex'>
      {items && items.map((item, idx) => (
        <div key={id()} className={showStyles(section, idx)} onClick={() => handleClick(idx)}>
          { item }
        </div>
      ))}
    </div>
  )
}
