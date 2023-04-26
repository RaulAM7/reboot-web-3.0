'use client'

import { v4 as id } from 'uuid'
import Image from 'next/image'
import Link from 'next/link'
// import Button from '@/components/Button.js'
import { I18N } from '@/i18n'

import { usePathname } from 'next/navigation'

export default function Footer () {
  const current = usePathname()

  const checkForm = () => {
    return current.includes('/applyForm')
  }

  return (
    <footer className={`bg-black text-white ${checkForm() ? 'hidden' : ''}`}>
      {/* LOGO, NEWSLETTER */}
      <div className='wrapper border-b'>
        <div className='flex justify-between py-4 flex-col md:flex-row'>
          <Image
            className="block h-8 w-auto"
            src="/logo_reboot.svg"
            height="50"
            alt="Reboot Academy Logo"
            width="200"
          />
          {/* <Button className="max-md:mt-4 max-md:mx-4" text="Suscribete a Newsletter" /> */}
        </div>
      </div>

      {/* NAVBAR, SOCIAL ICONS */}
      <div className='wrapper flex flex-col md:flex-row content-stretch justify-between items-center  border-b min-md:h-24 max-md:px-4'>
        {/* NAVBAR */}
        <div className='uppercase grow flex flex-col md:flex-row gap-y-2 max-md:my-4'>
          {I18N.navigation.map((item) => (
            <a
              key={id()}
              href={item.href}
              className="text-white rounded-md pr-5 py-2 text-sm font-medium text-left"
              aria-current={item.current ? 'page' : undefined}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* SOCIAL ICONS */}
        <div className='flex flex-row max-md:border-t'>
          <div className='border-x social_icon'>
            <a href={I18N.footer.social.instagram.url} target='_blank' className='flex align-middle'>
              <Image
                src="/social_instagram.svg"
                height="50"
                alt={I18N.footer.social.instagram.text}
                width="200"
              />
            </a>
          </div>

          <div className='border-x social_icon'>
            <a href={I18N.footer.social.whatsapp.url}>
              <Image
                src="/social_whatsapp.svg"
                height="50"
                alt={I18N.footer.social.whatsapp.text}
                width="200"
              />
            </a>
          </div>

          <div className='border-x social_icon'>
            <a href={I18N.footer.social.tiktok.url}>
              <Image
                src="/social_tiktok.svg"
                height="50"
                alt={I18N.footer.social.tiktok.text}
                width="200"
              />
            </a>
          </div>

          <div className='border-l social_icon'>
            <a href={I18N.footer.social.linkedin.url}>
              <Image
                src="/social_linkedin.svg"
                height="50"
                alt={I18N.footer.social.linkedin.text}
                width="200"
              />
            </a>
          </div>
        </div>
      </div>

      {/* SiteMap, FAQ, COPYRIGHT */}
      <div className='wrapper flex flex-col md:flex-row content-stretch justify-between items-stretch'>
        {/* SITEMAP */}
        <div className='border-b md:border-r grow'>
          <div className='py-6 max-md:ml-4'>
            <div className='font-bold text-lg pb-2'>{I18N.footer.sitemap.title}</div>
            {I18N.footer.sitemap.bootcamps.map(bootcamp => (
              <Link href={bootcamp.url} key={id()} className='block font-[300] py-2'>
                {bootcamp.text}
              </Link>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className='border-b md:border-r grow'>
          <div className='py-6 md:px-10 max-md:ml-4'>
            <div className='font-bold pb-4  text-lg '>{ I18N.footer.faq.title}</div>
            <a className='block pb-4'>{I18N.footer.faq.faq_title}</a>
            <a className='block'>{I18N.footer.faq.contact_title}</a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className='md:border-b grow'>
          <div className='py-6 md:px-10 max-md:ml-4'>
            <div className='font-bold pb-4'><Link href="/legal/secure_data">&copy; {I18N.footer.copyright.title}</Link></div>
            <a className='block pb-4'>{I18N.footer.copyright.terms}</a>
            <a className='block pb-4'>
              {I18N.footer.copyright.privacy}
            </a>
            <Link className='block pb-4' href={'/legal/cookies'}>
              Cookies
            </Link>
            <Link className='block pb-4' href={'/legal/privacy-policy'}>
              Política de Privacidad
            </Link>

          </div>
        </div>
      </div>
    </footer >
  )
}
