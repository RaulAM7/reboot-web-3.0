import Accordion from '@/components/Accordion'
import TopHeader from '@/components/TopHeader'
import Heading from '@/components/Heading'

import { I18N } from '@/i18n'

export default function faq () {
  const { faqs } = I18N
  return (
    <>
      <TopHeader titleBlue="FAQ" titleWhite="Preguntas frecuentes" imgSrc="/reboot5.jpeg" />
      <div className='mx-auto max-w-7xl'>
        <Heading text="Admisiones" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsAdmissions)} />

        <Heading text="Sobre los bootcamps" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsBootcamps)} />

        <Heading text="Sobre el currículum" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsCurriculum)} />

        <Heading text="Financiación y becas" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsFinancing)} />

        <Heading text="General" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsGeneral)} />

        <Heading text="Sobre Reboot Academy" />
        <Accordion items={faqs && faqs.filter(f => f.pageFaqsReboot)} />
      </div>
    </>
  )
}
