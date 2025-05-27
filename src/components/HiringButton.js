'use client'
import './CalendlyButton/CalendlyButton.css'
// import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
/* import SelectList from '@/components/SelectList' */
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import TextAreaInput from '@/components/TextAreaInput'
import CheckboxInput from '@/components/CheckboxInput'
import useLanguage from '@/hooks/useLanguage'
import { useTranslation } from 'react-i18next'
import Icon from './Icon'
import { ContactBasicInfo } from './ContactBasicInfo'

export default function HiringButton ({
  text,
  light,
  black,
  secondary,
  className,
  narrow,
  isDigitalKit = false,
  consulting
}) {
  // Styling stuff
  if (light) {
    className += ' bg-white'
  } else if (black) {
    className += ' bg-black text-white'
  } else if (secondary) {
    className += ' bg-secondary text-white'
  } else {
    className += ' bg-primary'
  }

  if (narrow) className += ' h-10 px-4'
  else className += ' h-14 px-6'

  // Form stuff
  /* const { services } = I18N.talent.subheader.form */

  const router = useRouter()
  const ZappierUrlHiring =
    'https://hooks.zapier.com/hooks/catch/4510970/oz6q9mo/'
  const ZappierUrlKitDigital =
    'https://hooks.zapier.com/hooks/catch/4510970/b84qevt/'
  const ZappierKitConsulting = 'https://hooks.zapier.com/hooks/catch/4510970/2jfcmq4/'

  const [company, setCompany] = useState('')
  /* const [service, setService] = useState('') */
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [description, setDescription] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)
  const [services, setServices] = useState([])

  const [showModal, setShowModal] = useState(false)
  const { t } = useTranslation()

  const { I18N } = useLanguage()

  const handleKitServices = (e, serviceTitle) => {
    if (e.target.checked) {
      setServices([...services, serviceTitle])
    } else {
      setServices(services.filter((service) => service !== serviceTitle))
    }
  }
  const handleCompany = (e) => {
    setCompany(e.target.value)
  }

  /* const handleService = (e) => {
    setService(e)
  } */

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

  const handleDescription = (e) => {
    setDescription(e.target.value)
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
      consent
    )
  }

  /* Seleccionar el servicio */
  /* const serviceId = () => {
    return services.filter(s => s.text === service)[0].stageId
  } */

  const validate = async () => {
    if (formValidated()) {
      if (isDigitalKit) {
        // Here HiringButton for Digital Kit
        await axios.post(
          ZappierUrlKitDigital,
          JSON.stringify({
            service: 559,
            services,
            name,
            surname: lastName,
            email,
            company,
            phone: `${prefix} ${phone}`,
            description
          })
        )
        router.push('/consultoria/thanks')
      } else if (consulting) {
        await axios.post(
          ZappierKitConsulting,
          JSON.stringify({
            services,
            name,
            lastName,
            email,
            company,
            phone: `${prefix} ${phone}`,
            description
          }))
        router.push('/asesor-digital/thanks')
      } else {
        // Here HiringButton for talent
        await axios.post(
          ZappierUrlHiring,
          JSON.stringify({
            service: 491,
            name,
            surname: lastName,
            email,
            company,
            phone: `${prefix} ${phone}`,
            description
          })
        )
        router.push('/talent/thanks')
      }
    }
  }

  // Close form when clicking outside
  const hideModal = (e) => {
    const form = document.getElementById('form-container')
    if (e.target === form) {
      setShowModal(false)
    }
  }
  // leading-8 flex items-center text-center text-lg md:text-[24px] font-bold rounded-md text-black min-w-[115px]
  return (
    <>
      <button
        type='button'
        className={`${className} text-center text-lg md:text-[24px] pb-1 font-bold rounded-md text-black min-w-[115px]`}
        onClick={() => setShowModal(!showModal)}
      >
        {text}
      </button>
      {showModal && (
        <div
          className='absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 z-50'
          onClick={hideModal}
        >
          <div
            id='form-container'
            className='top-0 fixed w-screen h-screen 3xl:max-w-[1920px] flex'
          >
            <form className='bg-white p-[20px] rounded-lg flex-column w-full sm:w-4/5 lg:w-3/5 max-w-[800px] lg:min-w-[800px] m-auto overflow-y-scroll lg:overflow-y-scroll max-h-[95%] z-50'>
              <div className='border-b border-gray-900/10 pb-6 flex-column'>
                <div
                  className='flex justify-end'
                  onClick={() => setShowModal(false)}
                >
                  <Icon
                    icon='close'
                    className='w-6 h-6 self-end cursor-pointer hover:text-primary'
                  />
                </div>

                <div className='flex flex-wrap justify-between gap-2'>
                  {isDigitalKit &&
                    t('kitDigital.services.services', {
                      returnObjects: true
                    }).map((s) => (
                      <CheckboxInput
                        key={id()}
                        id={s.id}
                        label={s.title}
                        value={services.includes(s.title)}
                        handleChange={(e) => handleKitServices(e, s.title)}
                      />
                    ))}
                  {consulting &&
                    t('asesorDigital.services.services', {
                      returnObjects: true
                    }).map((s) => (
                      <CheckboxInput
                        key={id()}
                        id={s.id}
                        label={s.title}
                        value={services.includes(s.title)}
                        handleChange={(e) => handleKitServices(e, s.title)}
                      />
                    ))}
                </div>
                <TextInput
                  label={t('misc.company.label')}
                  value={company}
                  name='company'
                  placeholder='Reboot Academy'
                  autofocus={true}
                  handleChange={handleCompany}
                />

                <TextInput
                  label={t('misc.applyForm.inputNombre')}
                  value={name}
                  name='first-name'
                  placeholder='Reboot'
                  handleChange={handleName}
                />
                <TextInput
                  label={t('misc.applyForm.inputApellido')}
                  value={lastName}
                  name='last-name'
                  placeholder='Academy'
                  handleChange={handleLastName}
                />
                <EmailInput
                  value={email}
                  handleChange={handleEmail}
                  validation={isInvalidEmail}
                />
                <PhoneInput
                  prefixValue={prefix}
                  phoneValue={phone}
                  validation={isInvalidPhone}
                  handlePrefixChange={handlePrefix}
                  handlePhoneChange={handlePhone}
                />
                <TextAreaInput
                  label={t('misc.company.cuenta')}
                  value={description}
                  name='description'
                  placeholder={I18N.misc.company.desc}
                  handleChange={handleDescription}
                />
              </div>
              <div>
                <div className='mt-2 space-y-6'>
                  <div className='mt-4 space-y-2'>
                    <ContactBasicInfo />
                    <CheckboxInput
                      label={t('misc.applyForm.know.consent')}
                      label2={t('misc.applyForm.know.consent2')}
                      route={'/legal/privacy-policy'}
                      value={consent}
                      handleChange={handleConsent}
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
                    className={`w-3/5 min-w-2/5 h-16 z-50 ${
                      formValidated() ? 'hover:bg-secondary' : ''
                    }`}
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
