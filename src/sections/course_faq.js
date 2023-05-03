import Accordion from '@/components/Accordion'
// import Button from '@/components/Button'
import Heading from '@/components/Heading'

import { I18N } from '@/i18n'

export default function CourseFAQ ({ title, course }) {
  const { faqs } = I18N
  console.log(course)
  return (
    <>
      <Heading text={title} />

      <div className='mx-auto max-w-7xl'>
        <Accordion items={faqs && faqs.filter(f => f.includedIn.includes(course))} />
        {/* <Button className='w-full' text='Ver todas' /> */}
      </div>
    </>
  )
}
