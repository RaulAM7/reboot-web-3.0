'use client'

import { v4 as id } from 'uuid'

import Image from 'next/image'
import Link from 'next/link'
// import { I18N } from '@/i18n'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import CookieConsent from '@/components/CookieConsent'
import Button from './Button'
import useLanguage from '@/hooks/useLanguage'
import { checkPage, checkLogo } from '@/utils/'

export default function Footer () {
  const { I18N } = useLanguage()
  const logosCss = 'h-[50px]'
  const [displayConsent, setDisplayConsent] = useState(false)
  const current = usePathname()

  const page = checkPage(current)

  const navigation = I18N.navigation[page] || []
  const common = I18N.navigation.common

  const handleClick = () => {
    setDisplayConsent(true)
  }

  return (
    <footer className="bg-[#000] text-white">
      {/* LOGO, NEWSLETTER */}
      <div className="wrapper border-b border-gray-600">
        <div className="flex justify-center items-center py-8 flex-col md:flex-row">
          <Image
            className="block h-8 w-auto"
            src={checkLogo(page)}
            height="50"
            alt="Reboot Academy Logo"
            width="200"
          />
        </div>
      </div>

      {/* NAVBAR, SOCIAL ICONS */}
      <div className="wrapper flex flex-col md:flex-row content-stretch justify-between md:items-center  border-b border-gray-600 min-md:h-24 max-md:px-4">
        {/* NAVBAR */}
        <div className="uppercase grow flex flex-col md:flex-row gap-y-2 max-md:my-4">
          {navigation.map((item) => (
            <a
              key={id()}
              href={item.href}
              className="text-white rounded-md pr-5 py-2 text-sm font-medium text-left hover:font-bold hover:text-primary"
              aria-current={item.current ? "page" : undefined}
            >
              {item.name}
            </a>
          ))}
          {common.map((item) => (
            <a
              key={id()}
              href={item.href}
              className="text-white rounded-md pr-5 py-2 text-sm font-medium text-left hover:font-bold hover:text-primary"
              aria-current={item.current ? "page" : undefined}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex flex-row max-md:border-t border-gray-600">
          <div className="md:border-x border-gray-600 social_icon">
            <a
              href={I18N.footer.social.instagram.url}
              target="_blank"
              className="flex align-middle"
            >
              <Image
                src="/social_instagram.svg"
                height="50"
                alt={I18N.footer.social.instagram.text}
                width="200"
              />
            </a>
          </div>

          <div className="md:border-x  border-gray-600 social_icon">
            <a href={I18N.footer.social.whatsapp.url} target="_blank">
              <Image
                src="/social_whatsapp.svg"
                height="50"
                alt={I18N.footer.social.whatsapp.text}
                width="200"
              />
            </a>
          </div>

          <div className="md:border-x  border-gray-600 social_icon">
            <a href={I18N.footer.social.tiktok.url} target="_blank">
              <Image
                src="/social_tiktok.svg"
                height="50"
                alt={I18N.footer.social.tiktok.text}
                width="200"
              />
            </a>
          </div>

          <div className="md:border-l  border-gray-600 social_icon">
            <a href={I18N.footer.social.linkedin.url} target="_blank">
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
      <div className="wrapper flex flex-col md:flex-row content-stretch justify-between items-stretch">
        {/* SITEMAP */}
        <div className="border-b md:border-r  border-gray-600 grow">
          <div className="py-6 max-md:ml-4">
            <div className="font-bold text-lg pb-2">
              {I18N.footer.sitemap.title}
            </div>
            {I18N.bootcamps.map((bootcamp) => (
              <Link
                href={"cursos/" + bootcamp.url}
                key={id()}
                className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
              >
                {bootcamp.title}
              </Link>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="border-b md:border-r  border-gray-600 grow">
          <div className="py-6 md:px-10 max-md:ml-4">
            <div className="font-bold pb-4 text-lg ">
              {I18N.footer.faq.title}
            </div>
            <Link
              href={"/faq"}
              key={id()}
              className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
            >
              {I18N.footer.faq.faq_title}
            </Link>
            <Link
              href={"/contacto"}
              key={id()}
              className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
            >
              {I18N.footer.faq.contact_title}
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="md:border-b  border-gray-600 grow">
          <div className="py-6 md:px-10 max-md:ml-4">
            <div className="font-bold pb-4">
              &copy; {I18N.footer.copyright.title}
            </div>
            <Link
              href={"/legal/cookies"}
              key={id()}
              className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
            >
              {I18N.misc.cookie.politica}
            </Link>
            <Link
              href={"/legal/privacy-policy"}
              key={id()}
              className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
            >
              {I18N.misc.cookie.privacy}
            </Link>
            <Link
              href={"/legal/transparency"}
              key={id()}
              className="block font-[300] py-2  hover:text-primary border-transparent capitalize border-2 pl-3 hover:border-l-primary"
            >
              {I18N.misc.cookie.transp}
            </Link>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Button handleClick={handleClick} text={I18N.misc.cookie.manage} />
      </div>

      {/* COLLABORATORS */}
      <div className="bg-white">
        <div className="pt-6 pb-3 text-center text-black font-bold">
          Project Supported by
        </div>
        <div className="wrapper md:w-4/5 py-6 flex items-center justify-around flex-wrap gap-6 md:gap-x-10">
          <a href="https://www.archipelagonext.com/" target="_blank">
            <img
              src="/logo_archipelago.webp"
              alt="Archipelago Next"
              className={logosCss}
            />
          </a>

          <a href="https://www.conector.com/" target="_blank">
            <img
              src="/logo_conector.png"
              alt="Connector Startup Accelerator"
              className={logosCss}
            />
          </a>

          <a
            href="https://www.canariasexcelenciatecnologica.com/"
            target="_blank"
          >
            <img
              src="/logo_cluster.webp"
              alt="Cluster Canarias Excelencia Tecnológica"
              className={logosCss}
            />
          </a>

          <a href="http://www.eun.org/" target="_blank">
            <img
              src="/logo_european_schoolnet.png"
              alt="European SchoolNet"
              className={logosCss}
            />
          </a>

          <a href="https://www.impactedtech.eu/impact-edtech/" target="_blank">
            <img
              src="/logo_impactEdTech.png"
              alt="Impact EdTech Accelerator"
              className={logosCss}
            />
          </a>

          <a href="https://www.sepe.es/HomeSepe" target="_blank">
            <img src="/logo_sepe.png" alt="SEPE" className={logosCss} />
          </a>

          <a
            href="https://www.gobiernodecanarias.org/empleo/sce/principal/index.html"
            target="_blank"
          >
            <img
              src="/logo_sce.jpeg"
              alt="Gobierno de Canarias"
              className={logosCss}
            />
          </a>

          <a href="https://cabildo.grancanaria.com/" target="_blank">
            <img
              src="/logo_cabildo_gc.png"
              alt="Cabildo de Gran Canaria"
              className={logosCss}
            />
          </a>

          <a href="https://www.spegc.org/en/" target="_blank">
            <img src="/logo_spegc.png" alt="SPEGC" className={logosCss} />
          </a>

          <a href="https://www.gobiernodecanarias.org/eica/" target="_blank">
            <img
              src="/logo_gobierno_canarias_economia.png"
              alt="Gobierno de Canarias"
              className={logosCss}
            />
          </a>

          <a href="https://european-union.europa.eu/index_en" target="_blank">
            <img
              src="/logo_union_europea.png"
              alt="Union Europea"
              className={logosCss}
            />
          </a>

          <a
            href="https://www.lamoncloa.gob.es/lang/en/Paginas/index.aspx"
            target="_blank"
          >
            <img
              src="/logo_gobierno_de_españa.png"
              alt="Gobierno de España"
              className={logosCss}
            />
          </a>

          <a
            href="https://european-union.europa.eu/live-work-study/funding-grants-subsidies_en"
            target="_blank"
          >
            <img
              src="/logo_fondos_europeos.png"
              alt="Fondos Europeos"
              className={logosCss}
            />
          </a>

          <a href="https://proexca.es/en/" target="_blank">
            <img src="/logo_proexca.png" alt="Proexca" className={logosCss} />
          </a>

          <a href="https://gobiernodecanarias.org/principal/" target="_blank">
            <img
              src="/logo_gobierno_de_canarias.png"
              alt="Gobierno de Canarias"
              className={logosCss}
            />
          </a>
        </div>
      </div>
      {displayConsent && (
        <CookieConsent
          display={displayConsent}
          setDisplay={setDisplayConsent}
        />
      )}
    </footer>
  );
}
