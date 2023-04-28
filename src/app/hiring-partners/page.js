'use client'
import { useState } from 'react'
import NavBar from '@/components/NavBar'
import FormHeader from '@/sections/form_header'
import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import CheckboxInput from '@/components/CheckboxInput'
import ThanksHeader from '@/sections/thanks_header'

export default function ContactForm () {
  const ZappierUrl = 'https://hooks.zapier.com/hooks/catch/4510970/34b5q8h/'

  const [company, setCompany] = useState('')
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)
  const [thanks, setThanks] = useState(false)

  const handleCompany = (e) => {
    setCompany(e.target.value)
  }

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
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return email.length !== 0 && email.length && !re.test(String(email).toLowerCase())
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

  const handleConsent = (e) => {
    setConsent(e.target.checked)
  }

  const handleAdvertise = (e) => {
    setAdvertise(e.target.checked)
  }

  const makeZappierRequest = (dealJson) => {
    const request = new XMLHttpRequest()
    return new Promise(function (resolve, reject) {
      request.onreadystatechange = function () {
        if (request.readyState !== 4) { return }
        if (request.status >= 200 && request.status < 300) {
          resolve(request)
        } else {
          reject(new Error({
            status: request.status,
            statusText: request.statusText
          }))
        }
      }
      request.open('POST', ZappierUrl, true)
      request.send(JSON.stringify(dealJson))
    })
  }

  const validate = async () => {
    if (name && lastName && email && !isInvalidEmail() && phone && !isInvalidPhone() && consent) {
      const zappierJson = {
        name,
        surname: lastName,
        email,
        company,
        phone: `${prefix} ${phone}`
      }
      await makeZappierRequest(zappierJson)
      setThanks(true)
    }
  }

  return (
    <>
      <NavBar dark />
      {
        !thanks &&
        <>
          <FormHeader
            title="Hiring Partners"
            desc="Forma parte de nuestra red de empresas y conecta con talento cualificado."
          />
          <form className='flex-column w-4/5 form-container lg:w-3/5 m-auto '>
            <div className="border-b border-gray-900/10 pb-12 flex-column mb-10">
              {
                <TextInput
                  label="Empresa*"
                  value={company}
                  name="company"
                  placeholder="Reboot Academy"
                  autofocus={true}
                  handleChange={handleCompany} />
              }
              {
                company &&
                <TextInput
                  label="Nombre*"
                  value={name}
                  name="first-name"
                  placeholder="Reboot"
                  handleChange={handleName} />
              }
              {
                name &&
                <TextInput
                  label="Apellidos*"
                  value={lastName}
                  name="last-name"
                  placeholder="Academy"
                  handleChange={handleLastName} />

              }
              {
                lastName &&
                <EmailInput
                  value={email}
                  handleChange={handleEmail}
                  validation={isInvalidEmail} />
              }
              {
                !isInvalidEmail() && email &&
                <PhoneInput
                  prefixValue={prefix}
                  phoneValue={phone}
                  validation={isInvalidPhone}
                  handlePrefixChange={handlePrefix}
                  handlePhoneChange={handlePhone} />
              }
            </div>
            {
              phone && !isInvalidPhone() &&
              <div className="border-b border-gray-900/10 pb-12">
                <div className="mt-5 space-y-10">
                  <div className="mt-6 space-y-6">
                    <CheckboxInput
                      label="Consiento el uso de mis datos para los fines indicados en la política de privacidad “SUS DATOS SEGUROS” disponibles en la web www.reboot.academy.*"
                      value={consent}
                      handleChange={handleConsent}
                      autofocus={true} />
                    <CheckboxInput
                      label="Consiento el uso de mis datos personales para recibir publicidad de su entidad con opción a darme de baja en cualquier momento."
                      value={advertise}
                      handleChange={handleAdvertise} />
                  </div>
                </div>
              </div>
            }
            {
              consent &&
              !isInvalidEmail() &&
              !isInvalidPhone() &&
              name &&
              lastName &&
              email &&
              phone &&
              prefix &&
              <div className="py-5 flex justify-center">
                <Button
                  text="Únete"
                  handleClick={validate}
                  className="hover:bg-secondary w-1/5 h-16"
                />
              </div>
            }
          </form>
        </>
      }
      {
        thanks &&
        <>
          <ThanksHeader
            title="Muchas gracias"
            desc="Muchas gracias por confiar en Reboot Academy. Nuestra misión es proporcionar a empresas como la tuya el talento que necesitan y potenciar los conocimientos y habilidades de los equipos. Nos pondremos en contacto contigo muy pronto."
          />
        </>
      }
    </>
  )
}
