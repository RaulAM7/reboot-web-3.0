'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

import FormHeader from '@/sections/form_header'
import NavBar from '@/components/NavBar'
import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import SelectInput from '@/components/SelectInput'
import TextAreaInput from '@/components/TextAreaInput'
import CheckboxInput from '@/components/CheckboxInput'

import useLanguage from '@/hooks/useLanguage'
import { useTranslation } from 'react-i18next'

export default function ContactForm () {
  const { I18N } = useLanguage()
  const { t } = useTranslation('index')
  const router = useRouter()
  const ZappierUrl = 'https://hooks.zapier.com/hooks/catch/4510970/oz1cuoy/'

  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [know, setKnow] = useState('')
  const [request, setRequest] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)

  const handleName = (e) => {
    setName(e.target.value)
  }

  const handleLastName = (e) => {
    setLastName(e.target.value)
  }

  const handleEmail = (e) => {
    setEmail(e.target.value)
  }

  const isInvalidEmail = () => {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return (
      email.length !== 0 &&
      email.length &&
      !re.test(String(email).toLowerCase())
    )
  }

  const handlePrefix = (e) => {
    setPrefix(e.target.value)
  }

  const handlePhone = (e) => {
    setPhone(e.target.value)
  }

  const isInvalidPhone = () => {
    return phone.length !== 0 && phone.length < 9
  }

  const handleKnow = (e) => {
    setKnow(e.target.value)
  }

  const handleRequest = (e) => {
    setRequest(e.target.value)
  }

  const handleConsent = (e) => {
    setConsent(e.target.checked)
  }

  const handleAdvertise = (e) => {
    setAdvertise(e.target.checked)
  }

  const formValidated = () => {
    return (
      name &&
      lastName &&
      email &&
      !isInvalidEmail() &&
      phone &&
      !isInvalidPhone() &&
      know &&
      consent
    )
  }

  const validate = async () => {
    if (formValidated()) {
      await axios.post(
        ZappierUrl,
        JSON.stringify({
          name,
          surname: lastName,
          email,
          request,
          phone: `${prefix} ${phone}`,
          sendInfo: advertise,
          meetReboot: `${know}`
        })
      )
      router.push('/contacto/thanks')
    }
  }

  return (
    <div className='w-full'>
      <NavBar white/>
      {
        <>
          <FormHeader
            title={t('misc.buttons.hi')}
            desc={t('misc.applyForm.contact')}
            whatsapp
          />
          <form className='flex-column m-auto max-w-2xl wrapper'>
            <div className='border-b border-gray-900/10 pb-12 flex-column mb-10'>
              {
                <TextInput
                  label={t('misc.applyForm.inputNombre')}
                  value={name}
                  name='first-name'
                  placeholder='Reboot'
                  autofocus={true}
                  handleChange={handleName}
                />
              }
              {name && (
                <TextInput
                  label={t('misc.applyForm.inputApellido')}
                  value={lastName}
                  name='last-name'
                  placeholder='Academy'
                  handleChange={handleLastName}
                />
              )}
              {lastName && (
                <EmailInput
                  value={email}
                  handleChange={handleEmail}
                  validation={isInvalidEmail}
                />
              )}
              {!isInvalidEmail() && email && (
                <PhoneInput
                  prefixValue={prefix}
                  phoneValue={phone}
                  validation={isInvalidPhone}
                  handlePrefixChange={handlePrefix}
                  handlePhoneChange={handlePhone}
                />
              )}
              {!isInvalidPhone() && phone && (
                <SelectInput
                  label={t('misc.applyForm.how.heading')}
                  value={know}
                  handleChange={handleKnow}
                  options={Object.values(I18N.misc.applyForm.how.options)}
                />
              )}
              {know && (
                <TextAreaInput
                  label={t('misc.applyForm.helpLabel')}
                  value={request}
                  placeholder={t('misc.applyForm.helpLabel')}
                  handleChange={handleRequest}
                />
              )}
            </div>
            {know && (
              <div className='border-b border-gray-900/10 pb-12'>
                <div className='mt-5 space-y-10'>
                  <div className='mt-6 space-y-6'>
                    <CheckboxInput
                      label={t('misc.applyForm.know.consent')}
                      value={consent}
                      handleChange={handleConsent}
                      autofocus={true}
                    />
                    <CheckboxInput
                      label={t('misc.applyForm.know.advertise')}
                      value={advertise}
                      handleChange={handleAdvertise}
                    />
                  </div>
                </div>
                <div className='py-5 flex justify-center'>
                  <Button
                    disabled={!formValidated()}
                    black={!formValidated()}
                    primary={formValidated()}
                    text={t('misc.buttons.contact')}
                    handleClick={validate}
                    className={`w-3/5 min-w-2/5 h-16 ${
                      formValidated() ? 'hover:bg-secondary' : ''
                    }`}
                  />
                </div>
              </div>
            )}
          </form>
          <div className='wrapper pb-10 max-w-2xl m-auto text-[10px] text-gray-500 text-left'>
            <h2 className='mb-3 text-[16px] font-bold  mt-16'>
              {t('misc.applyForm.know.basic')}
            </h2>
            <p>
              <strong className='mt-2'>
                {t('misc.applyForm.know.responsible')}
              </strong>{' '}
              {t('misc.company.name')}
            </p>

            <p>
              <strong className='mt-2'>
                {t('misc.applyForm.know.direccion')}
              </strong>{' '}
              {t('misc.company.address')}
            </p>

            <p>
              <strong className='mt-2'>{t('misc.applyForm.know.end')}</strong>{' '}
              {t('I18N.misc.data.d1')}
            </p>
            <p>
              <strong className='mt-2'>{t('misc.applyForm.know.publi')}</strong>{' '}
              {t('I18N.misc.data.d2')}
            </p>

            <p>
              <strong className='mt-2'>{t('misc.applyForm.know.legal')}</strong>{' '}
              {t('I18N.misc.data.d3')}
            </p>

            <p>
              <strong className='mt-2'>{t('misc.applyForm.know.dest')}</strong>{' '}
              {t('I18N.misc.data.d4')}
            </p>

            <p>
              <strong className='mt-2'>
                {t('misc.applyForm.know.rights')}
              </strong>{' '}
              {t('I18N.misc.data.d5')}
            </p>

            <p>
              <strong className='mt-2'>{t('misc.applyForm.know.info')}</strong>{' '}
              {t('I18N.misc.data.d6')}
            </p>
          </div>
        </>
      }
    </div>
  )
}
