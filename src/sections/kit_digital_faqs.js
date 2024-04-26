// import Button from '@/components/Button'

import Accordion from '@/components/Accordion'
import Heading from '@/components/Heading'
// import { I18N } from '@/i18n'
import useLanguage from '@/hooks/useLanguage'

export default function KitDigitalFAQ () {
  const { I18N } = useLanguage()
  const { faqs } = I18N

  return (
    <>
      <Heading text={I18N.cursos.faq.title} />

      <div className="wrapper mx-auto">
        <Accordion
          items={faqs && faqs.filter((f) => f.includedIn.includes('kit-digital'))}
        />
        {/* <Button className='w-full' text='Ver todas' /> */}
      </div>
    </>
  )
}
