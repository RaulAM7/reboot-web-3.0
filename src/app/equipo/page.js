import TopHeader from '@/components/TopHeader'
import { I18N } from '@/i18n'

export default function Team () {
  return (
    <>
      <TopHeader
        {...I18N.team.heading}
      />
    </>
  )
}
