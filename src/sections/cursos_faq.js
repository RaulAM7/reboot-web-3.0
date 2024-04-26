import Accordion from '@/components/Accordion'
// import Button from '@/components/Button'
import Heading from '@/components/Heading'
import useLanguage from '@/hooks/useLanguage'

// import { I18N } from '@/i18n'

export default function CursosFAQ () {
  const { I18N } = useLanguage()
  const { faqs } = I18N

  return (
    <>
      <Heading text={ I18N.cursos.faq.title } />

      <div className='wrapper mx-auto'>
        <Accordion items={faqs && faqs.filter(f => f.includedIn.includes('general')) } />
        {/* <Button className='w-full' text='Ver todas' /> */}
      </div>
    </>
  )
}
