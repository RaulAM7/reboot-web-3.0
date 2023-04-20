import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { I18N } from '@/i18n'

export default function PageBootcamps () {
  return (
    <>
      <Heading text="Nuestros Bootcamps" />

      <div className='my-0'>
        {I18N.bootcamps.courses.map((bootcamp, idx) => (
          <div key="idx" className='hover:bg-black hover:text-white border-b py-6'>
            <div className='wrapper'>
              <div className='flex justify-between'>
                <h3 className='text-2xl font-semibold'>{bootcamp.title}</h3>
                <Button text="Mas info" secondary></Button>
              </div>
              <div className='flex justify-between mt-2'>
                <p>
                  <span className='font-semibold'>Ediciones: </span>
                  {bootcamp.editions
                    .map((edition, idx2, arr) => (
                      <>
                        <span key={idx2} className='font-light'>{edition}</span>
                        {idx2 !== arr.length - 1 && ' - '}
                      </>
                    ))
                  }
                </p>
                <p className='text-secondary'>
                  {`${bootcamp.mode} / ${bootcamp.duration}`}
                  {}
                </p>
              </div>
            </div>
          </div>
        )) }

      </div>
    </>
  )
};
