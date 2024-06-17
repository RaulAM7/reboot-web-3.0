import { v4 as id } from 'uuid'

export default function CursosCourseRequisitos ({ items }) {
  return (
    <>
      <div className='bg-white'>
        <div className='flex max-lg:flex-col lg:grid grid-cols-1 gap-6 justify-stretch'>
          {items?.text?.map(t =>
            <div
              key={id()}
              dangerouslySetInnerHTML={{ __html: t }}
              className='font-thin text-base md:text-xl mb-2 md:mb-2 px-3 course-salidas'
            />
          )}
        </div>
      </div>
    </>
  )
}
