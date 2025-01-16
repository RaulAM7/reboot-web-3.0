import Accordion from '@/components/Accordion'
// import Button from '@/components/Button'
import Heading from '@/components/Heading'
import { useTranslation } from 'react-i18next'

// import { I18N } from '@/i18n'

export default function CourseFAQ ({ title, course }) {
  const { t } = useTranslation('index')
  const faqs = t('faqs', { returnObjects: true })
  return (
    <>
      <Heading text={title} />

      <div className='wrapper mx-auto'>
        <Accordion items={faqs && faqs.filter(f => f.includedIn.includes(course))} />
        {/* <Button className='w-full' text='Ver todas' /> */}
      </div>
    </>
  )
}
