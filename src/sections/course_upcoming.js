import { v4 as id } from 'uuid'

import Heading from '@/components/Heading'
import Button from '@/components/Button'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

export default function CourseUpcoming ({ title, course }) {
  const { t } = useTranslation('index')

  return (
    <>
      <Heading text={title} />

      {course && (
        <div className='my-0 bg-creme'>
          {course.editions.length > 0 &&
            course.editions.map((e) => (
              <div
                key={id()}
                className='py-6 md:py-12 paddingBody px-6 bg-creme border-b border-b-black'
              >
                <div className=''>
                  <div className='flex justify-between'>
                    <h3 className='text-4xl md:text-6xl font-extrabold  '>
                      {e.title}
                    </h3>
                    <Link
                      href={{
                        pathname: '/applyForm',
                        query: {
                          bootcamp: course.title,
                          edition: e.title
                        }
                      }}
                    >
                      <Button
                        text={t('misc.buttons.applyMinus')}
                        secondary
                        className='hidden md:block'
                      ></Button>
                    </Link>
                  </div>
                  <div className='flex flex-col md:flex-row justify-between gap-6 mt-8'>
                    <p className='text-xl md:text-3xl'>
                      <span className='font-semibold'>{t('misc.dates')}: </span>
                      {e.start !== e.end
                        ? `${e.start} - ${e.end}`
                        : `${e.start}`}
                    </p>
                    <p className='text-secondary text-xl md:text-3xl md:text-end font-semibold'>
                      {`${course?.mode}`}
                    </p>
                  </div>
                  <Link
                    href={{
                      pathname: '/applyForm',
                      query: {
                        bootcamp: course.title,
                        edition: e.title
                      }
                    }}
                  >
                    <Button
                      text={t('misc.buttons.applyMinus')}
                      secondary
                      className='md:hidden mt-6 h-fit py-3'
                    ></Button>
                  </Link>
                </div>
                {course.gratis && (
                  <div className='flex flex-col md:flex-row justify-end gap-4 text-lg mt-6'>
                    <p>{course.subsidisedText}</p>
                    {course.subsidisedIcons?.map((icon) => (
                      <img key={id()} src={icon.src} alt={icon.alt} className='w-32 max-w-full h-16 self-end' />
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      )}
    </>
  )
}
