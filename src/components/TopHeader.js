import ImageCarousel from './ImageCarousel'
import Button from '@/components/Button.js'

export default function TopHeader ({ titleBlue, titleWhite, desc, buttonText, imgSrc, imgSrcArr, courseMode }) {
  return (
    <>
      <div className='gradient absolute w-screen h-[100vh] md:h-[1000px] -z-10 top-0'></div>

      <main>
        <div className="wrapper flex flex-col justify-between gap-10 lg:flex-row py-10">
          <div className='w-96 min-w-[400px] text-white'>

            <h1 className='text-6xl sm:text-7xl leading-[65px]'>
              <span className='text-primary block mb-2'>{titleBlue}</span>
              {titleWhite}
            </h1>

            <h2 className='mt-6 tracking-wide'>{desc}</h2>

            { buttonText &&
              <div className='flex mt-6 space-between'>
                <Button text={buttonText} className='mr-4'></Button>
              </div>
            }
          </div>

          { imgSrc &&
            <div className='md:max-lg:max-h-[300px]' style={{
              backgroundImage: `url(${imgSrc})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
              <img src={imgSrc} alt="Reboot Academy" className='object-cover' />
            </div>
          }

          { imgSrcArr?.length > 0 && <ImageCarousel images={imgSrcArr} /> }
        </div>

        {courseMode &&
          <div className='flex justify-end'>
            <div className='flex items-center w-full lg:w-3/4 h-16 lg:h-32 pl-2 bg-black text-secondary text-4xl lg:text-5xl'>
              {courseMode}
            </div>
          </div>
        }
      </main>
    </>
  )
}
