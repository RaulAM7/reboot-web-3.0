import { v4 as id } from 'uuid'
import Link from 'next/link'
import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { I18N } from '@/i18n'

export default function PageBootcamps ({ title, masInfo, ediciones }) {
  return (
    <>
      <Heading text={title} />

      <div className='my-0 wrapper'>
        {I18N.bootcamps.map((bootcamp, index, array) => (
          <div key={id()}
            className={`hover-block py-6
              ${array.length - 1 === index ? '' : 'border-b'}  `}
          >
            <div className=''>
              <div className='flex justify-between'>
                <h3 className='text-2xl font-semibold pl-6'>{bootcamp.title}</h3>
                <Link href={`/cursos/${bootcamp.url}`} >
                  <Button text={masInfo} secondary className='px-6'></Button>
                </Link>
              </div>
              <div className='flex justify-between mt-2 pl-6'>
                <p>
                  <span className='font-semibold'>{ediciones}: </span>
                  {bootcamp.editions
                    .map((edition, idx, arr) => (
                      <>
                        <span key={id()} className='font-light'>{edition.title}</span>
                        {idx !== arr.length - 1 && ' - '}
                      </>
                    ))
                  }
                </p>
                <p className='text-secondary'>
                  {`${bootcamp.mode} / ${bootcamp.duration}`}
                  { }
                </p>
              </div>
            </div>
          </div>
        ))}

      </div>
    </>
  )
};
