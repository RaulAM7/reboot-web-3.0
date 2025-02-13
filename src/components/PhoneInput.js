import { useTranslation } from 'react-i18next'

export default function PhoneInput ({
  prefixValue,
  phoneValue,
  autofocus,
  validation,
  handlePrefixChange,
  handlePhoneChange
}) {
  const { t } = useTranslation('index')

  return (
    <div className='sm:col-span-3'>
      <label className='block text-xl font-medium leading-6 text-gray-900 mt-2'>
        {t('misc.phone')}
      </label>
      <div className='mt-2 rounded-md shadow-sm flex'>
        <input
          type='text'
          id='phone'
          value={prefixValue}
          className='pl-3 text-gray-900 block w-1/4 mr-5 rounded-md border-0 py-1.5 ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 focus:ring-primary'
          placeholder='+34'
          autoComplete='no'
          onChange={handlePrefixChange}
        />
        <input
          type='text'
          name='phone'
          id='phone'
          value={phoneValue}
          autoFocus={autofocus}
          className={`relative text-gray-900 pl-3 block w-full rounded-md border-0 py-1.5 pr-10 ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 ${
            validation()
              ? 'text-red-900 ring-red-300 focus:ring-red-500'
              : 'focus:ring-primary'
          }`}
          placeholder=''
          onChange={handlePhoneChange}
        />
      </div>
      {validation() && (
        <>
          {/* <div className="absolute bottom-1px right-100 flex items-center pr-3">
                  <ExclamationCircleIcon className="h-5 w-5 text-red-500" aria-hidden="true" />
                </div> */}
          <p className='mt-2 text-sm text-red-600' id='email-error'>
            {t('misc.errorPhone')}
          </p>
        </>
      )}
    </div>
  )
}
