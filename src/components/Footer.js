'use client'

import { v4 as id } from 'uuid'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { checkPage, checkLogo } from '@/utils/'
import { useTranslation } from 'react-i18next'

export default function Footer () {
  const { t } = useTranslation('index')
  const logosCss = 'h-[24px] md:h-[36px] lg:h-[50px]'
  const current = usePathname()

  const page = checkPage(current)

  return (
    <footer className='bg-[#000] text-white '>
      <div className='paddingBody'>
        {/* LOGO, NEWSLETTER */}
        <div className='w-full '>
          <div className='flex flex-col md:flex-row border-b-[0.5px] border-b-gray-500 justify-between items-center paddingBody md:py-9'>
            <Image
              className='block h-7 w-auto mb-8 md:mb-0'
              src={checkLogo(page)}
              height='50'
              alt='Reboot Academy Logo'
              width='200'
            />
            {/* SOCIAL ICONS */}
            <div className='w-screen md:w-auto flex flex-row items-center justify-around md:justify-end gap-8 p-8 md:p-0 border-t-[0.5px] border-b-gray-500 md:border-none '>
              <div className='w-12'>
                <a
                  href={t('footer.social.instagram.url')}
                  target='_blank'
                  className='flex align-middle'
                >
                  <Image
                    src='/social_instagram.svg'
                    height='50'
                    alt={t('footer.social.instagram.text')}
                    width='200'
                  />
                </a>
              </div>
              <div className='w-12'>
                <a href={t('footer.social.linkedin.url')} target='_blank'>
                  <Image
                    src='/social_linkedin.svg'
                    height='50'
                    alt={t('footer.social.linkedin.text')}
                    width='200'
                  />
                </a>
              </div>
              <div className='w-12'>
                <a href={t('footer.social.whatsapp.url')} target='_blank'>
                  <Image
                    src='/social_whatsapp.svg'
                    height='50'
                    alt={t('footer.social.whatsapp.text')}
                    width='200'
                  />
                </a>
              </div>

              {/* <div className='w-12'>
              <a href={t('footer.social.tiktok.url')} target='_blank'>
                <Image
                  src='/social_tiktok.svg'
                  height='50'
                  alt={t('footer.social.tiktok.text')}
                  width='200'
                />
              </a>
            </div> */}
            </div>
          </div>
        </div>

        {/* SiteMap, FAQ, COPYRIGHT */}
        <div className='flex flex-col text-xl md:flex-row content-stretch justify-between  items-stretch'>
          {/* SITEMAP */}
          <div className='w-screen md:w-fit md:px-12 lg:px-[60px] md:grow border-b-[0.5px] border-b-gray-500 md:border-r-[0.5px] md:border-r-gray-500'>
            <div className='py-6 md:py-0 md:pt-8 max-md:ml-4'>
              <div className='font-bold text-lg pb-2'>
                {t('footer.sitemap.title')}
              </div>
              {t('bootcamps') &&
                t('bootcamps', { returnObjects: true }).map((bootcamp) => (
                  <Link
                    href={'cursos/' + bootcamp.url}
                    key={id()}
                    className='block mb-2 font-[300] hover:text-primary border-transparent capitalize border-2 hover:border-l-primary'
                  >
                    {bootcamp.title}
                  </Link>
                ))}
            </div>
          </div>

          {/* FAQ */}
          <div className='w-screen md:w-fit md:px-12 lg:px-[60px] grow border-b-[0.5px] border-b-gray-500 md:border-r-[0.5px] md:border-r-gray-500'>
            <div className='py-6 md:py-0 md:pt-8 max-md:ml-4'>
              <div className='font-bold text-lg '>{t('footer.faq.title')}</div>
              <Link
                href={'/faq'}
                key={id()}
                className='block font-[300] my-2 hover:text-primary border-transparent capitalize border-2  hover:border-l-primary'
              >
                {t('footer.faq.faq_title')}
              </Link>
              <Link
                href={'/contacto'}
                key={id()}
                className='block font-[300] hover:text-primary border-transparent capitalize border-2  hover:border-l-primary'
              >
                {t('footer.faq.contact_title')}
              </Link>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className='w-screen md:w-fit md:px-12 lg:px-[60px] grow'>
            <div className='py-6 md:py-8 max-md:ml-4'>
              <Link
                href={'/legal/cookies'}
                key={id()}
                className='block font-[300] hover:text-primary border-transparent capitalize border-2 hover:border-l-primary'
              >
                {t('misc.cookie.politica')}
              </Link>
              <Link
                href={'/legal/privacy-policy'}
                key={id()}
                className='block font-[300] my-2 hover:text-primary border-transparent capitalize border-2 hover:border-l-primary'
              >
                {t('misc.cookie.privacy')}
              </Link>
              <Link
                href={'/legal/transparency'}
                key={id()}
                className='block font-[300] my-2 hover:text-primary border-transparent capitalize border-2 hover:border-l-primary'
              >
                {t('misc.cookie.transp')}
              </Link>
              <div className='font-bold'>
                &copy; {t('footer.copyright.title')}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* COLLABORATORS */}
      <div className='bg-white flex flex-col items-center px-6'>
        <div className='pt-6 pb-3 text-center text-black font-bold'>
          {t('footer.supportedBy')}
        </div>
        <div className='paddingBody py-6 flex flex-wrap items-center justify-around gap-5 lg:gap-7 md:gap-y-10'>
          <a href='https://www.archipelagonext.com/' target='_blank'>
            <img
              src='/logo_archipielago.png'
              alt='Archipelago Next'
              className={logosCss}
            />
          </a>

          <a href='https://www.conector.com/' target='_blank'>
            <img
              src='/logo_conector.png'
              alt='Connector Startup Accelerator'
              className={logosCss}
            />
          </a>

          <a
            href='https://www.canariasexcelenciatecnologica.com/'
            target='_blank'
          >
            <img
              src='/logo_cluster.png'
              alt='Cluster Canarias Excelencia Tecnológica'
              className={logosCss}
            />
          </a>

          <a href='http://www.eun.org/' target='_blank'>
            <img
              src='/logo_europeanSchool.png'
              alt='European SchoolNet'
              className={logosCss}
            />
          </a>

          <a href='https://www.impactedtech.eu/impact-edtech/' target='_blank'>
            <img
              src='/logo_impactEdTech.png'
              alt='Impact EdTech Accelerator'
              className={logosCss}
            />
          </a>

          <a href='https://proexca.es/en/' target='_blank'>
            <img src='/logo_proexca.png' alt='Proexca' className='h-[50px]' />
          </a>

          <a href='https://www.spegc.org/en/' target='_blank'>
            <img src='/logo_spegc.png' alt='SPEGC' className={logosCss} />
          </a>

          <a href='https://cabildo.grancanaria.com/' target='_blank'>
            <img
              src='/logo_cabildo_gc.png'
              alt='Cabildo de Gran Canaria'
              className={logosCss}
            />
          </a>

          <a href='https://gobiernodecanarias.org/principal/' target='_blank'>
            <img
              src='/logo_gobierno_de_canarias.png'
              alt='Gobierno de Canarias'
              className={logosCss}
            />
          </a>

          <a
            href='https://www.gobiernodecanarias.org/empleo/sce/principal/index.html'
            target='_blank'
          >
            <img
              src='/logo_sce.png'
              alt='Gobierno de Canarias'
              className={logosCss}
            />
          </a>

          <a href='https://www.gobiernodecanarias.org/eica/' target='_blank'>
            <img
              src='/logo_gobierno_canarias_economia.png'
              alt='Gobierno de Canarias'
              className={logosCss}
            />
          </a>

          <a href='https://www.sepe.es/HomeSepe' target='_blank'>
            <img src='/logo_sepe.png' alt='SEPE' className={logosCss} />
          </a>

          <a
            href='https://www.lamoncloa.gob.es/lang/en/Paginas/index.aspx'
            target='_blank'
          >
            <img
              src='/logo_gobierno_de_españa.png'
              alt='Gobierno de España'
              className={logosCss}
            />
          </a>

          <a href='https://european-union.europa.eu/index_en' target='_blank'>
            <img
              src='/logo_union_europea.png'
              alt='Union Europea'
              className={logosCss}
            />
          </a>

          <a
            href='https://european-union.europa.eu/live-work-study/funding-grants-subsidies_en'
            target='_blank'
          >
            <img
              src='/logo_fondos_europeos.png'
              alt='Fondos Europeos'
              className='h-[40px]'
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
