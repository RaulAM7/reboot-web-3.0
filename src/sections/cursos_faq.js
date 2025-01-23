import Accordion from '@/components/Accordion'
// import Button from '@/components/Button'
import Heading from '@/components/Heading'
import { useTranslation } from 'react-i18next'

// import { I18N } from '@/i18n'

export default function CursosFAQ () {
  const { t } = useTranslation()
  const faqs = t('faqs', { returnObjects: true })

  return (
    <>
      <Heading text={t('cursos.faq.title')} />

      <div className='bg-creme'>
        <Accordion
          items={faqs && faqs.filter((f) => f.includedIn.includes('general'))}
        />
        {/* <Button className='w-full' text='Ver todas' /> */}
      </div>
    </>
  )
}
