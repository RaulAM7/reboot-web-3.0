import { v4 as id } from 'uuid'
import DOMPurify from 'dompurify'
import Icon from '@/components/Icon'

export default function CursosCourseSalidas ({ items }) {
  console.log(items.items)
  return (
    <>
      <div className='bg-white'>
        <div className='flex max-lg:flex-col gap-6 justify-stretch'>
          {items.items.map(salida =>
            <div
              key={id()}
              className=''
            >
              {/* TITLE BAR */}
              <div className='flex border border-black my-6 h-20 '>
                <div className='w-20 bg-black text-white flex justify-center items-center'>
                  <Icon icon={salida.icon} className='h-[40px] text-primary' />
                </div>
                <div className='flex justify-center items-center text-xl ml-2 font-thin'> {salida.header}</div>
              </div>

              {/* TEXTOS SALIDAS */}
              {salida.text.map(p =>
                <p
                  key={id()}
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(p) }}
                  className='font-thin mb-2 md:mb-4 px-3 course-salidas'
                />
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
