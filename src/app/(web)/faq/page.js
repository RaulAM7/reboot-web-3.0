import Accordion from '@/components/Accordion'
import TopHeader from '@/components/TopHeader'
import Heading from '@/components/Heading'

import { I18N } from '@/i18n'

export default function Faq () {
  const { faqs } = I18N
  return (
    <>
      <TopHeader titleBlue="FAQ" titleWhite="Preguntas frecuentes" imgSrc="/reboot5.jpeg" />
      <div className='mx-auto max-w-7xl'>
        <Heading text="Admisiones" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'Admisiones')} />

        <Heading text="Sobre los bootcamps" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'Sobre los bootcamps')} />

        <Heading text="Sobre el currículum" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'Sobre el currículum')} />

        <Heading text="Financiación y becas" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'Financiación y becas')} />

        <Heading text="General" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'General')} />

        <Heading text="Sobre Reboot Academy" />
        <Accordion items={faqs && faqs.filter(f => f.category === 'Sobre Reboot Academy')} />
      </div>
    </>
  )
}
