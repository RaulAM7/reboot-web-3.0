'use client'

import { forwardRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

import Heading from '@/components/Heading'
import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
import SelectList from '@/components/SelectList'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import CheckboxInput from '@/components/CheckboxInput'

import { I18N } from '@/i18n'

export const HiringForm = forwardRef(function HiringForm (props, ref) {
  const { title, services } = I18N.hiringPartners.partners_page.form

  const router = useRouter()
  const ZappierUrl = 'https://hooks.zapier.com/hooks/catch/4510970/oz6q9mo/'

  const [company, setCompany] = useState('')
  const [service, setService] = useState('')
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)

  const handleCompany = (e) => {
    setCompany(e.target.value)
  }

  const handleService = (e) => {
    setService(e)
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

  const formValidated = () => {
    return name && lastName && service && email && !isInvalidEmail() && phone && !isInvalidPhone() && consent
  }

  const serviceId = () => {
    return services.filter(s => s.text === service)[0].stageId
  }

  const validate = async () => {
    if (formValidated()) {
      await axios.post(
        ZappierUrl,
        JSON.stringify({
          service: serviceId(),
          name,
          surname: lastName,
          email,
          company,
          phone: `${prefix} ${phone}`
        }))
      router.push('/reboot-partners/thanks')
    }
  }

  return (
    <>
      <Heading text={title} ref={ref} />

      <form className='flex-column w-4/5 lg:w-3/5 max-w-[600px] m-auto '>
        <div className="border-b border-gray-900/10 pb-12 flex-column mb-10">
          {
            <TextInput
              label="Empresa"
              value={company}
              name="company"
              placeholder="Reboot Academy"
              autofocus={true}
              handleChange={handleCompany} />
          }
          {
            <SelectList
              label="¿Qué servicio te interesa?"
              items={services.map(s => s.text)}
              value={service}
              name="service"
              placeholder="Seleccione uno..."
              handleChange={handleService} />
          }
          {
            company &&
            <TextInput
              label="Nombre"
              value={name}
              name="first-name"
              placeholder="Reboot"
              handleChange={handleName} />
          }
          {
            name &&
            <TextInput
              label="Apellidos"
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
                  label="Consiento el uso de mis datos para los fines indicados en la política de privacidad “SUS DATOS SEGUROS” disponibles en la web www.reboot.academy."
                  value={consent}
                  handleChange={handleConsent}
                  autofocus={true} />
                <CheckboxInput
                  label="Consiento el uso de mis datos personales para recibir publicidad de su entidad con opción a darme de baja en cualquier momento."
                  value={advertise}
                  handleChange={handleAdvertise} />
              </div>
            </div>
            <div className="py-5 flex justify-center">
              <Button
                disabled={!formValidated()}
                black={!formValidated()}
                primary={formValidated()}
                text="ÚNETE"
                handleClick={validate}
                className={`w-3/5 min-w-2/5 h-16 ${formValidated() ? 'hover:bg-secondary' : ''}`}
              />
            </div>
          </div>
        }
      </form>
    </>
  )
})
