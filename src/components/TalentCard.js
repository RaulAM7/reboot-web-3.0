import CalendlyButton from './CalendlyButton/CalendlyButton'
import Icon from './Icon'

export default function TalentCard ({ logo, title, text }) {
  return (
    <div className='bg-primary p-6 md:p-6 min-w-[300px] md:w-full flex flex-col items-center'>
      {/* photo */}
      <div className='relative h-[80px] w-[80px] mb-4'>
        <Icon
          icon={logo}
          className='object-cover'
        />
      </div>

      {/* Name, description */}
      <div className='md:h-8 text-black text-2xl md:text-3xl font-extrabold my-2 grow mb-12 text-center'>
        {title}
      </div>
      <div className='grow mb-12'>
        {text &&
          <div className='text-black text-base md:text-xl font-light pt-2 text-center'>{text}</div>
        }
      </div>
      <div>
        <CalendlyButton black text="Más información" />
      </div>
    </div>
  )
}
