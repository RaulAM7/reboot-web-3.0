import { v4 as id } from 'uuid'
import Link from 'next/link'
import Button from '@/components/Button'
// import HorizontalCard from '@/components/HorizontalCard'

// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

export default function HiringPartners ({ scrollToForm }) {
  const { I18N } = useLanguage()
  const { title, intro, services, outro, imgSrc } = I18N.hiringPartners.partners_page.partners

  return (
    <>
      <div className="bg-white w-full">
        <div className="wrapper flex flex-col lg:flex-row lg:h-[650px]">

          {/* TEXT LEFT */}
          <div className="py-6 pl-0 pr-4 z-50
          md:max-lg:mt-10
          lg:py-6 lg:flex-1  ">
            <div className="max-w-2xl lg:mx-0">
              <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mt-6">
                {title}
              </h1>
              <div className="mt-6 text-base md:text-xl font-normal leading-7 text-gray-600 text-justify mr-6">
                <p className='mb-6'>
                  {intro}
                </p>
                <ul className='mb-6 text-base md:text-xl font-normal list-disc list-inside'>
                  {services.map((s) => <li key={id()} className='mb-2'>{ s }</li>)}
                </ul>
                <p className='mb-6 text-base md:text-xl font-normal'>
                  {outro}
                </p>
              </div>
              <div className='mt-8'>
                <div className='mt-4 sm:mt-0'>
                  <Link href="">
                    <Button secondary text="Más Info" handleClick={scrollToForm} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* IMAGE */}
          <div
            key={id()}
            className='w-[100%] max-lg:h-[250px] lg:flex-1 lg:-mr-8'
            style={{
              backgroundImage: `url(${imgSrc})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
          </div>
        </div>
      </div>
    </>
  )
}
