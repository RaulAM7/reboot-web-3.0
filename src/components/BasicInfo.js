import React from 'react'
import { useTranslation } from 'react-i18next'

export const BasicInfo = () => {
  const { t } = useTranslation('index')

  return (
    <div className='wrapper pb-10 max-w-2xl m-auto text-base text-gray-500 text-left'>
      <h2 className='mb-3 text-lg font-bold  mt-16'>
        {t('misc.applyForm.know.basic')}
      </h2>
      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.responsible')}</strong>{' '}
        {t('misc.company.name')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.direccion')}</strong>{' '}
        {t('misc.company.address')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.end')}</strong>{' '}
        {t('misc.data.d1')}
      </p>
      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.publi')}</strong>{' '}
        {t('misc.data.d2')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.legal')}</strong>{' '}
        {t('misc.data.d3')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.dest')}</strong>{' '}
        {t('misc.data.d4')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.rights')}</strong>{' '}
        {t('misc.data.d5')}
      </p>

      <p>
        <strong className='mt-2'>{t('misc.applyForm.know.info')}</strong>{' '}
        {t('misc.data.d6')}
      </p>
    </div>
  )
}
