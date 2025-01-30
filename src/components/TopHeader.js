import { useEffect, useState } from 'react'
import Button from '@/components/Button.js'
import NavBar from '@/components/NavBar.js'
import { useRouter } from 'next/navigation'

export default function TopHeader ({
  titleBlue,
  titleWhite,
  desc,
  buttonText,
  setVisible,
  imgSrc,
  imgSrcArr,
  background,
  courseMode,
  small
}) {
  // const [loaded, setLoaded] = useState(false)
  const [bgStyle, setBgStyle] = useState({})
  const router = useRouter()
  // Main div and gradient have same height
  /* const fixedHeight = () => {
    return courseMode
      ? 'min-h-[720px] md:min-h-[800px] lg:min-h-[975px]'
      : 'min-h-[720px] md:min-h-[800px] lg:min-h-[975px]'
  } */

  /*   const topPosition = () => {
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
  } */

  const checkFunction = () => {
    if (setVisible) return setVisible(true)
    else router.push('contacto')
  }

  useEffect(() => {
    if (background) {
      setBgStyle({
        backgroundImage: `linear-gradient(to right, 
                                rgba(0, 0, 0, 1) 5%, 
                                rgba(0, 0, 0, 0) 12%, 
                                rgba(0, 0, 0, 0) 90%, 
                                rgba(0, 0, 0, 1) 95%), 
                             url(${background})`,
        backgroundRepeat: 'no-repeat'
      })
    }
  }, [background])

  return (
    <div className='w-full min-h-[600px] md:min-h-[800px] lg:min-h-[775px] h-[600px] md:h-[800px] lg:h-[775px] bg-[rgba(0,0,0,1)] flex justify-center'>
      <div
        className={
          'h-autow-full select-none bg-center bg-cover w-full max-w-[1940px]'
        }
        style={bgStyle}
      >
        <NavBar />

        {/*         <div className={` absolute ${fixedHeight()}`}></div>
         */}
        <main className='h-[85%] flex flex-col justify-between items-center gap-10 paddingBody px-6 pb-6 md:py-16 lg:py-20 lg:pb-24'>
          <div className='h-full flex flex-col justify-center md:justify-start items-center lg:gap-10 md:flex-row pt-0-8'>
            {/* TEXT LEFT */}
            <div className='w-full lg:w-[65%] text-white'>
              <h1 className='text-6xl lg:text-8xl leading-[0.9] lg:leading-[0.9] font-extrabold'>
                <span className='text-primary block'>{titleBlue}</span>
                <p className='text-6xl leading-[0.9] lg:leading-[0.9] lg:text-8xl '>
                  {titleWhite}
                </p>
              </h1>

              <h2
                className='text-base leading-[1] md:text-3xl mt-6 mb-6 md:mb-0 tracking-wide'
                dangerouslySetInnerHTML={{ __html: desc }}
              ></h2>

              {courseMode && (
                <div className='flex flex-col-reverse sm:flex-row sm:justify-start sm:items-center gap-6 mt-12 space-between'>
                  <div className=''>
                    <Button
                      handleClick={checkFunction}
                      text={buttonText}
                      className='mr-4'
                    />
                  </div>
                  <div
                    className='flex items-start w-fit
                font-black  bg-black text-secondary
                text-2xl lg:text-5xl'
                  >
                    {courseMode}
                  </div>
                </div>
              )}

              {buttonText && !courseMode && (
                <div className='flex mt-6 space-between'>
                  {/* SHOW WISEC LOGO IF WE ARE IN WISE BOOTCAMP */}
                  {imgSrc?.includes('wise') && (
                    <img
                      src='/logos/WISE_FULL_WHITE.svg'
                      alt='WISEC Logo'
                      className='w-auto h-20'
                    />
                  )}
                  <Button
                    handleClick={checkFunction}
                    text={buttonText}
                    className='mr-4'
                  />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
