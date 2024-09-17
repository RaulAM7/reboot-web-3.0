import { useState } from 'react'
import ImageCarousel from './ImageCarousel'
import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export default function TopHeader ({
  titleBlue,
  titleWhite,
  desc,
  buttonText,
  setVisible,
  imgSrc,
  imgSrcArr,
  courseMode,
  small
}) {
  const [loaded, setLoaded] = useState(false)
  const router = useRouter()
  // Main div and gradient have same height
  const fixedHeight = () => {
    return courseMode
      ? 'h-[750px] md:h-[854px] lg:h-[604px]'
      : 'h-[850px] md:h-[1050px] lg:h-[600px]'
  }

  const topPosition = () => {
    switch (imgSrc) {
      case '/AI-Developer.jpg':
        return 'object-top'
      case '/elder/fer2.jpg':
        return 'object-top'
      case '/elder/team2.jpg':
        return 'object-bottom'
      default:
        return ''
    }
  }

  const checkFunction = () => {
    if (setVisible) return setVisible(true)
    else router.push('contacto')
  }

  return (
    <div className={`${fixedHeight()} bg-black opacity-[0.99] select-none` }>

      <NavBar />

      <div className={`gradient absolute w-screen -z-10 top-0 ${fixedHeight()}`}></div>

      {courseMode &&
        <div className={`absolute right-0 z-50
                top-[673px] sm:top-[573px] md:top-[773px] lg:top-[500px]
                w-[100%] lg:w-[60vw]
                flex items-center
                font-black  bg-black text-secondary
                h-16 md:h-20 lg:h-20
                pl-2 lg:pl-6 pr-6
                text-2xl lg:text-4xl`}>
          {courseMode}
        </div>
      }

      <main className=''>
        <div className="wrapper flex flex-col justify-between lg:gap-10 lg:flex-row pt-0-8">
          {/* TEXT LEFT */}
          <div className='w-96 min-w-[400px] text-white grow mb-16'>
            <h1 className='text-6xl md:text-7xl font-extrabold leading-[65px]'>
              <span className='text-primary block mb-2'>{titleBlue}</span>
              <p className={`${small ? 'text-2xl md:text-4xl' : 'text-6xl md:text-7xl'} leading-tight`}>{titleWhite}</p>
            </h1>

            <h2
              className='text-base md:text-xl mt-6 tracking-wide'
              dangerouslySetInnerHTML={{ __html: desc }}
            ></h2>

            { buttonText &&
              <div className='flex mt-6 space-between'>
                { /* SHOW WISEC LOGO IF WE ARE IN WISE BOOTCAMP */ }
                { imgSrc?.includes('wise') &&
                <img
                  src="/logos/WISE_FULL_WHITE.svg"
                  alt="WISEC Logo"
                  className='w-auto h-20'
                /> }
                <Button
                  handleClick={checkFunction}
                  text={buttonText}
                  className='mr-4' />
              </div>
            }
          </div>

          {/* SINGLE IMAGE */}
          {imgSrc &&
            <div className={`w-[100%] ${imgSrc === '/students/ecommerce.jpg' ? 'h-[400px]' : 'max-lg:h-[250px]'}`}>
              <div
                className={`w-[100%] h-[100%] max-lg:h-[250px] lg:max-h-[440px] lg:flex-1
                image-container ${loaded ? 'loaded' : ''} relative`}
              >
                <Image
                  src={imgSrc}
                  alt={imgSrc}
                  quality={75}
                  className={`object-cover ${topPosition()} w-auto z-[0]`}
                  fill
                  priority
                  onLoadingComplete={() => setLoaded(true)}
                />
              </div>
            </div>
          }

          {/* IMAGE CAROUSEL */}
          {imgSrcArr?.length > 0 &&
            <div className='w-[100%] max-lg:h-[200px] lg:h-[200px]'>
              <ImageCarousel images={imgSrcArr} />
            </div>
          }
        </div>
      </main>
    </div>
  )
}
