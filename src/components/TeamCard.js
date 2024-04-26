import Badge from './Badge'
import Image from 'next/image'
import { v4 as id } from 'uuid'
import useLanguage from '@/hooks/useLanguage'

export default function TeamCard ({ tags, linkedinUrl, name, position, info, imgList, img }) {
  const { I18N } = useLanguage()

  return (
    <div className='p-8 w-full lg:w-1/2 border-b lg:even:border-l flex flex-col justify-between'>
      {/* photo */}
      <div className='h-[265px] relative w-[265px] mb-4'>
        <Image
          src={img}
          fill
          alt={name}
          className=' object-cover object-top'
        />
      </div>

      {/*  Tags & Linkedin */}
      <div>
        {tags && tags.map(tag => (
          <Badge key={id()} text={tag} className="mr-2 mb-2 capitalize"/>
        ))}

        <a href={linkedinUrl} target="_blank">
          <Image
            src="/social_linkedin_black.svg"
            height="20"
            alt="Linkedin Profile"
            width="20"
            className='inline-flex ml-6'
          />
        </a>
      </div>

      {/* Name, position, description */}
      <div className='text-black text-4xl font-extrabold my-2'>{name}</div>
      <div className='text-black text-3xl font-light'>{position}</div>
      <div className='grow'>
        {info && info.map(infoText =>
          <div key={id()} className='text-black text-xl font-light pt-2'>{infoText}</div>
        )}
      </div>

      {/* Experiencia profesional  */}
      <div className='text-black font-black text-xs md:text-md my-4'>{I18N.misc.profesion}</div>
      <div className='flex flex-wrap'>
        {imgList && imgList.map(img => (
          <Image
            key={id()}
            src={img.logo}
            height="40"
            alt={img.name}
            title={img.name}
            width="40"
            className='mr-6 mb-2 grayscale'
          />
        ))}
      </div>
    </div>
  )
}
