'use client'
import { useRef, useState, useEffect } from 'react'
import axios from 'axios'

import { XMarkIcon } from '@heroicons/react/24/outline'
import TextInput from '@/components/TextInput'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import SelectInput from '@/components/SelectInput'
import CheckboxInput from '@/components/CheckboxInput'
import Button from '@/components/Button'
import useLanguage from '@/hooks/useLanguage'
import { useRouter } from 'next/navigation'

export default function DownloadSyllabus ({ courseName, setVisible, courseEditions }) {
  const { I18N } = useLanguage()
  const background = useRef(null)
  const router = useRouter()

  const [edition, setEdition] = useState('')
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [know, setKnow] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(true)

  const isInvalidEmail = () => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return email.length !== 0 && email.length && !re.test(String(email).toLowerCase())
  }

  const isInvalidPhone = () => phone.length !== 0 && phone.length < 9

  const formValidated = () =>
    consent && !isInvalidEmail() && !isInvalidPhone() && name && lastName && email && phone && prefix && know

  const validate = async () => {
    const { activeKey, stageSyllabus } = courseEditions.find(e => e.title === edition)

    await axios.post(
      'https://hooks.zapier.com/hooks/catch/4510970/ozdxfsr/',
      JSON.stringify({
        activeKey,
        stageKey: stageSyllabus,
        name,
        surname: lastName,
        email,
        phone: `${prefix} ${phone}`,
        postalCode: postalCode,
        meetReboot: know,
        sendInfo: advertise
      }))
    router.push('/applyForm/thanks')
  }

  // Prevent Scrolling on page when div is showing
  const closeDiv = () => {
    document.body.style.overflowY = 'auto'
    document.body.style.height = 'auto'
    setVisible(false)
  }
  useEffect(() => {
    document.body.style.overflowY = 'hidden'
    document.body.style.height = '100vh'
  }, [])

  return (
    <div
      ref={background}
      onClick={(e) => {
        if (e.target === background.current) {
          closeDiv()
        }
      }}
      className='fixed top-0 left-0 w-full h-full z-40
      bg-white md:bg-black md:bg-opacity-90 text-black
      flex items-start md:items-center md:justify-center overflow-auto'
    >
      <div className='h-full md:h-4/5 bg-white bg-opacity-100 relative overflow-y-scroll'>
        <XMarkIcon
          onClick={() => closeDiv()}
          className=' absolute top-3 right-3 h-6 w-6'
          aria-hidden='true'
        />
        <h1 className='text-2xl md:text-3xl text-center mt-6 mb-2 uppercase text-primary font-bold'>
          {I18N.misc.jump}
        </h1>

        <h2 className='text-center font-light mb-0'>
          {I18N.misc.full} <br />
          <strong> {courseName}</strong>
        </h2>

        <div className='px-3 md:w-2/3 mx-auto py-6'>
          <SelectInput
            label='Edición'
            value={edition}
            handleChange={(e) => {
              setEdition(e.target.value)
            }}
            options={[
              'Selecciona una opción',
              ...courseEditions.map((e) => e.title)
            ]}
          />

          <TextInput
            label={I18N.misc.applyForm.inputNombre}
            value={name}
            name='first-name'
            placeholder='Elon'
            handleChange={(e) => {
              setName(e.target.value)
            }}
          />

          <TextInput
            label={I18N.misc.applyForm.inputApellido}
            value={lastName}
            name='last-name'
            placeholder='Musk'
            handleChange={(e) => {
              setLastName(e.target.value)
            }}
          />

          <EmailInput
            value={email}
            handleChange={(e) => {
              setEmail(e.target.value)
            }}
            validation={isInvalidEmail}
          />

          <PhoneInput
            prefixValue={prefix}
            phoneValue={phone}
            validation={isInvalidPhone}
            handlePrefixChange={(e) => {
              setPrefix(e.target.value)
            }}
            handlePhoneChange={(e) => {
              setPhone(e.target.value)
            }}
          />

          <TextInput
            label={I18N.misc.applyForm.postalCode}
            value={postalCode}
            name='postal-code'
            placeholder='35XXX'
            handleChange={(e) => {
              setPostalCode(e.target.value)
            }}
          />

          <SelectInput
            label={I18N.misc.applyForm.how.heading}
            value={know}
            handleChange={(e) => {
              setKnow(e.target.value)
            }}
            options={Object.values(I18N.misc.applyForm.how.options)}
          />

          <div className='mt-8 space-y-6'>
            <CheckboxInput
              label={I18N.misc.applyForm.know.consent}
              value={consent}
              handleChange={(e) => {
                setConsent(e.target.checked)
              }}
            />

            <CheckboxInput
              label={I18N.misc.applyForm.know.advertise}
              value={advertise}
              handleChange={(e) => {
                setAdvertise(e.target.checked)
              }}
            />
          </div>
          <div className='py-5 flex justify-center'>
            <Button
              disabled={!formValidated()}
              black={!formValidated()}
              primary={formValidated()}
              text={I18N.misc.buttons.download}
              handleClick={validate}
              className={formValidated() ? 'hover:bg-secondary' : ''}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
