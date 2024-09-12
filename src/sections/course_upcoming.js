import { v4 as id } from 'uuid'

import Heading from '@/components/Heading'
import Button from '@/components/Button'
import Link from 'next/link'
import useLanguage from '@/hooks/useLanguage'

export default function CourseUpcoming ({ title, course }) {
  const { I18N } = useLanguage()

  return (
    <>
      <Heading text={title} />

      { course &&
        <div className='my-0 bg-white'>
          {course.editions.length > 0 && course.editions.map(e => (
            <div key={id()} className='border-b py-6
              hover:bg-black hover:text-white hover:border-b-black'>
              <div className='wrapper'>
                <div className='flex justify-between'>
                  <h3 className='text-4xl md:text-6xl font-extrabold'>{ e.title }</h3>
                  <Link href={{
                    pathname: '/applyForm',
                    query: {
                      bootcamp: course.title,
                      edition: e.title
                    }
                  }}>
                    <Button text={I18N.misc.buttons.applyMinus} secondary></Button>
                  </Link>
                </div>
                <div className='flex justify-between mt-2'>
                  <p className='text-xl md:text-3xl'>
                    <span className='font-semibold'>{I18N.misc.dates}: </span>
                    { e.start !== e.end ? `${e.start} - ${e.end}` : `${e.start}`}
                  </p>
                  <p className='text-secondary text-xl md:text-3xl font-semibold'>
                    {`${course?.mode}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      }
    </>
  )
}
