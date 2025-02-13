import useLanguage from '@/hooks/useLanguage'

export default function ThanksHeader ({ title, desc }) {
  const { I18N } = useLanguage()

  return (
    <>
      <div className='pt-10 pb-12 gradient-vert '>
        <h1 className='text-6xl sm:text-7xl leading-[65px] my-2 text-center text-primary'>
          {title}
        </h1>
      </div>
      <div className='thanks-container flex flex-col justify-center min-h-[400px]'>
        <div className='w-3/5 mx-auto'>
          <h3 className='my-5 text-lg leading-6 text-gray-600 text-center'>
            {desc}
          </h3>
        </div>
        <h3 className='text-lg leading-6 text-gray-600 text-center'>
          {I18N.misc.greet}
        </h3>
        <h3 className='text-lg leading-6 text-gray-600 text-center'>
          {I18N.misc.rebootteam} <strong>Reboot Academy</strong>
        </h3>
      </div>
    </>
  )
}
