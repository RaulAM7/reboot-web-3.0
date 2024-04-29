import { v4 as id } from 'uuid'
import Icon from '@/components/Icon'

export default function CursosCourseSalidas ({ items }) {
  return (
    <>
      <div className='bg-white'>
        <div className='flex max-lg:flex-col lg:grid grid-cols-3 gap-6 justify-stretch'>
          {items?.items?.map(salida =>
            <div
              key={id()}
              className=''
            >
              {/* TITLE BAR */}
              <div className='flex border border-black my-6 h-20 '>
                <div className='w-20 bg-black text-white flex justify-center items-center'>
                  <Icon icon={salida.icon} className='h-[36px] text-primary' />
                </div>
                <div className='flex justify-center items-center text-xl md:text-3xl ml-2 font-thin'> {salida.header}</div>
              </div>

              {/* TEXTOS SALIDAS */}
              {salida?.text?.map(p =>
                <div
                  key={id()}
                  dangerouslySetInnerHTML={{ __html: p }}
                  className='font-thin text-base md:text-xl mb-2 md:mb-2 px-3 course-salidas'
                />
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
