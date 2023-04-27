import { v4 as id } from 'uuid'

import Heading from '@/components/Heading'
import Button from '@/components/Button'

export default function CourseUpcoming ({ title, course }) {
  return (
    <>
      <Heading text={title} />

      { course &&
        <div className='my-0 bg-white'>
          {course.editions.length > 0 && course.editions.map(e => (
            <div key={id()} className='hover:bg-black hover:text-white border-b py-6'>
              <div className='wrapper'>
                <div className='flex justify-between'>
                  <h3 className='text-2xl font-semibold'>{ e.title }</h3>
                  <Button text="Aplicar" secondary></Button>
                </div>
                <div className='flex justify-between mt-2'>
                  <p>
                    <span className='font-semibold'>Fechas: </span>
                    {/* {u.editions
                      .map((edition, idx, arr) => (
                        <>
                          <span key={id()} className='font-light'>{edition}</span>
                          {idx !== arr.length - 1 && ' - '}
                        </>
                      ))
                    } */}
                  </p>
                  <p className='text-secondary'>
                    {`${course?.mode}`}
                    { }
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
