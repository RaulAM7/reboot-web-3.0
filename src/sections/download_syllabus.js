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

export default function DownloadSyllabus ({ courseName, setVisible, courseEditions }) {
  const background = useRef(null)

  const [edition, setEdition] = useState('')
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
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
    console.log(courseEditions, edition)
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
        meetReboot: know,
        sendInfo: advertise
      }))

    alert('Form Sent')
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
      className="fixed top-0 left-0 w-full h-full z-40
      bg-white md:bg-black md:bg-opacity-90 text-black
      flex items-start md:items-center md:justify-center overflow-auto">

      <div className='md:w-[700px] bg-white bg-opacity-100 relative'>
        <XMarkIcon
          onClick={() => closeDiv()}
          className=" absolute top-3 right-3 h-6 w-6"
          aria-hidden="true" />
        <h1
          className='text-2xl md:text-3xl text-center mt-6 mb-2 uppercase text-primary font-bold'>
          ¡DA EL GRAN SALTO!
        </h1>

        <h2 className='text-center font-light mb-0'>
          Descargue programa completo de <br />
          <strong> {courseName}</strong>
        </h2>

        <div className='px-3 md:w-2/3 mx-auto py-6'>
          <SelectInput
            label="Edición"
            value={edition}
            handleChange={(e) => { setEdition(e.target.value) }}
            options={[
              'Selecciona una opción',
              ...courseEditions.map(e => e.title)
            ]}
            />

          <TextInput
            label="Nombre"
            value={name}
            name="first-name"
            placeholder="Elon"
            autofocus={true}
            handleChange={(e) => { setName(e.target.value) }} />

          <TextInput
            label="Apellidos"
            value={lastName}
            name="last-name"
            placeholder="Musk"
            autofocus={true}
            handleChange={(e) => { setLastName(e.target.value) }} />

          <EmailInput
            value={email}
            handleChange={(e) => { setEmail(e.target.value) }}
            validation={isInvalidEmail} />

          <PhoneInput
            prefixValue={prefix}
            phoneValue={phone}
            validation={isInvalidPhone}
            handlePrefixChange={(e) => { setPrefix(e.target.value) }}
            handlePhoneChange={(e) => { setPhone(e.target.value) }} />

          <SelectInput
            label="¿Cómo nos conociste?"
            value={know}
            handleChange={(e) => { setKnow(e.target.value) }}
            options={[
              'Selecciona una opción',
              'Redes sociales',
              'Youtube o Google',
              'Radio, prensa o TV',
              'Familia o amigo/as'
            ]} />

          <div className="mt-8 space-y-6">
            <CheckboxInput
              label="Consiento el uso de mis datos para los fines indicados en la política de privacidad “SUS DATOS SEGUROS” disponibles en la web www.reboot.academy.*"
              value={consent}
              handleChange={(e) => { setConsent(e.target.checked) }}
              autofocus={true} />

            <CheckboxInput
              label="Consiento el uso de mis datos personales para recibir publicidad de su entidad con opción a darme de baja en cualquier momento."
              value={advertise}
              handleChange={(e) => { setAdvertise(e.target.checked) }} />
          </div>
          <div className="py-5 flex justify-center">
            <Button
              disabled={!formValidated()}
              black={!formValidated()}
              primary={formValidated()}
              text="DESCARGAR"
              handleClick={validate}
              className={formValidated() ? 'hover:bg-secondary' : ''}
            />
          </div>
        </div>
      </div>

    </div>
  )
}
