import Image from 'next/image'

export default function TeacherCard ({ name, info, photoUrl, linkedinUrl }) {
  return (
    <div className='bg-primary p-6 md:p-6 min-w-[300px] md:w-full flex flex-col justify-between'>
      {/* photo */}
      <div className='relative h-[100px] w-[100px] mb-4'>
        <Image
          src={photoUrl}
          fill
          alt={name}
          className='object-cover rounded-full'
        />
      </div>

      {/* Name, description */}
      <div className='md:h-8 text-black text-3xl font-extrabold my-2'>
        {name}
      </div>
      <div className='grow'>
        {info &&
          <div className='text-black text-base md:text-xl font-light pt-2'>{info}</div>
        }
      </div>

      {/*  Linkedin */}
      <div className='mt-5'>
        <a href={linkedinUrl || '#'} target="_blank" className=' inline pr-2'>
          <Image
            src="/social_linkedin_black.svg"
            height="20"
            alt="Linkedin Profile"
            width="20"
            className='inline pb-2'
          />
        </a>
      </div>
    </div>
  )
}
