import Button from '@/components/Button.js'

export default function TopHeader ({ titleBlue, titleWhite, desc, buttonText, imgSrc }) {
  return (
    <>
      <div className='gradient absolute w-screen h-[700px] -z-10 top-0'></div>
      <main className="">
        <div className="wrapper flex py-20">
          <div className='w-96 text-white ml-6'>
            <h1 className='text-6xl sm:text-7xl leading-[65px] my-2'>
              <span className='text-primary block mb-2'>{titleBlue}</span>
              {titleWhite}
            </h1>
            <h2 className='mt-6 tracking-wide'>{desc}</h2>
            <div className='flex mt-6 space-between'>
              <Button text={buttonText} className='mr-4'></Button>
            </div>
          </div>
          <div className='invisible lg:visible ml-40'>
            <img src={imgSrc} alt="" className='absolute' />
          </div>
        </div>
      </main>
    </>
  )
}
