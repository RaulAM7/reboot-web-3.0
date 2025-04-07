import Link from 'next/link'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const ContactBasicInfo = (isTalentForm = true) => {
  const { t } = useTranslation('')
  return (
    <div className=' text-gray-500 text-sm leading-tight'>
      <p className='font-bold'>
        {t('misc.applyForm.know.textPrivacyPolicyTitle')}
      </p>
      <p>
        {t('misc.applyForm.know.textPrivacyPolicyResponsible')}{' '}
        <Link
          href='/legal/privacy-policy'
          target='u_blank'
          className='text-blue-600 underline hover:text-primary'
        >
          (+Info)
        </Link>
      </p>
      <p>
        {isTalentForm
          ? t('misc.applyForm.know.textPrivacyPolicyContactPurpose')
          : t('misc.applyForm.know.textPrivacyPolicyCoursePurpose')}
        <Link
          href='/legal/privacy-policy'
          target='u_blank'
          className='text-blue-600 underline hover:text-primary'
        >
          (+Info)
        </Link>
      </p>
      <p>
        {t('misc.applyForm.know.textPrivacyPolicyRights')}
        <Link
          href='/legal/policy-privacy'
          target='u_blank'
          className='underline text-blue-600'
        >
          {t('misc.applyForm.know.linkPrivacyPolicy')}
        </Link>
      </p>
    </div>
  )
}
