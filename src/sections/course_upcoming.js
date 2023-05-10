import { v4 as id } from 'uuid'

import Heading from '@/components/Heading'
import Button from '@/components/Button'
import Link from 'next/link'

export default function CourseUpcoming ({ title, course }) {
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
                  <h3 className='text-2xl font-semibold'>{ e.title }</h3>
                  <Link href={{
                    pathname: '/applyForm',
                    query: {
                      bootcamp: course.title,
                      edition: e.title
                    }
                  }}>
                    <Button text="Aplicar" secondary></Button>
                  </Link>
                </div>
                <div className='flex justify-between mt-2'>
                  <p>
                    <span className='font-semibold'>Fechas: </span>
                    { `${e.start} - ${e.end}` }
                  </p>
                  <p className='text-secondary'>
                    {`${course?.mode} `}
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
