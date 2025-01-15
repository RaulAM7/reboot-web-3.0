import { useTranslation } from 'react-i18next'

export default function EmailInput ({ value, placeholder, autofocus, validation, handleChange }) {
  const { t } = useTranslation('index')

  return (
    <div className='sm:col-span-3'>
      <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
        {t('misc.email')}
      </label>
      <div className='mt-2'>
        <input
          type='email'
          name='email'
          autoFocus={autofocus}
          value={value}
          placeholder='reboot@academy.com'
          className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 ${
            validation()
              ? 'text-red-900 ring-red-300 focus:ring-red-500'
              : 'focus:ring-primary'
          }`}
          onChange={handleChange}
        />
        {validation() && (
          <>
            {/* <div className="absolute bottom-9 right-0 flex items-center pr-3">
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500" aria-hidden="true" />
                  </div> */}
            <p className='mt-2 text-sm text-red-600' id='email-error'>
              {t('misc.errorEmail')}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
