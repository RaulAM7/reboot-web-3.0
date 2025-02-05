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
  courseFunded,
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
      const updateBgStyle = () => {
        if (window.innerWidth > 1940) {
          setBgStyle({
            backgroundImage: `linear-gradient(to right, 
                              rgba(0, 0, 0, 1) 5%, 
                              rgba(0, 0, 0, 0) 12%, 
                              rgba(0, 0, 0, 0) 90%, 
                              rgba(0, 0, 0, 1) 95%), 
                           url(${background})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          })
        } else {
          setBgStyle({
            backgroundImage: `url(${background})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          })
        }
      }

      updateBgStyle()

      window.addEventListener('resize', updateBgStyle)

      return () => window.removeEventListener('resize', updateBgStyle)
    }
  }, [background])

  return (
    <div
      className={`w-full ${
        courseFunded?.funded ? 'min-h-[770px]' : 'min-h-[600px]'
      } md:min-h-[800px] lg:min-h-[775px] h-[600px] md:h-[800px] lg:h-[800px] bg-[rgba(0,0,0,1)] flex justify-center`}
    >
      <div
        className={
          'h-auto-full select-none bg-center bg-cover w-full max-w-[1940px] '
        }
        style={bgStyle}
      >
        <NavBar />

        {/*         <div className={` absolute ${fixedHeight()}`}></div>
         */}
        <main className='h-fit overflow-auto  paddingBody px-6 py-8 md:py-10 lg:pb-14'>
          <div className='h-full flex flex-col justify-center md:justify-start items-center md:gap-8 md:flex-row pt-0-8'>
            {/* TEXT LEFT */}
            <div className='w-full lg:w-[65%] text-white'>
              <h1 className='text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] lg:leading-[0.9] font-extrabold'>
                <span className='text-primary block'>{titleBlue}</span>
                <p className='text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.9] lg:leading-[0.9]'>
                  {titleWhite}
                </p>
              </h1>

              <h2
                className='text-base leading-[1] md:text-3xl mt-6 md:mt-6 mb-3 md:mb-0 tracking-wide'
                dangerouslySetInnerHTML={{ __html: desc }}
              ></h2>

              {courseMode && (
                <div className='flex flex-col-reverse sm:flex-row sm:justify-start sm:items-center gap-6 mt-12 sm:mt-6 space-between'>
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
              {courseFunded?.funded && (
                <div className='flex flex-col md:flex-row md:items-center md:justify-start gap-4 text-lg mt-6 pb-12 md:mb-0'>
                  <p>{courseFunded.subsidisedText}</p>
                  {courseFunded.subsidisedIcons?.map((icon, idx) => (
                    <img
                      key={idx}
                      src={icon.src}
                      alt={icon.alt}
                      className='w-36 md:w-40 max-w-full '
                    />
                  ))}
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
