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

export default function ContactForm () {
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

  const validate = async () => {
    if (name && lastName && email && !isInvalidEmail() && phone && !isInvalidPhone() && know && consent) {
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
        }))
      router.push('/contacto/thanks')
    }
  }

  return (
    <>
      <NavBar dark />
      {
        <>
          <FormHeader
            title="¡Hola!"
            desc="Déjanos tus datos para poder ponernos en contacto contigo."
          />
          <form className='flex-column m-auto max-w-2xl'>
            <div className="border-b border-gray-900/10 pb-12 flex-column mb-10">
              {
                <TextInput
                  label="Nombre"
                  value={name}
                  name="first-name"
                  placeholder="Reboot"
                  autofocus={true}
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
              {
                !isInvalidPhone() && phone &&
                <SelectInput
                  label="¿Cómo nos conociste?"
                  value={know}
                  handleChange={handleKnow}
                  options={[
                    'Selecciona una opción',
                    'Redes sociales',
                    'Youtube o Google',
                    'Radio, prensa o TV',
                    'Familia o amigo/as'
                  ]} />
              }
              {
                know &&
                <TextAreaInput
                  label="Cuéntanos en qué te podemos ayudar"
                  value={request}
                  placeholder="Escribe tu consulta aquí..."
                  handleChange={handleRequest} />
              }
            </div>
            {
              know &&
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
              know &&
              <div className="py-5 flex justify-center">
                <Button
                  text="Contactar"
                  handleClick={validate}
                    className="hover:bg-secondary w-3/5 min-w-2/5 h-16"
                />
              </div>
            }
          </form>
          <div className="pb-10 max-w-2xl m-auto text-[10px] text-gray-500 text-left">
            <h2 className='mb-3 text-[16px] font-bold  mt-16'>
              Información básica sobre la protección de datos
            </h2>
            <p>
              <strong className='mt-2'>Responsable del tratamiento</strong> Reboot Academy SL.
            </p>

            <p>
              <strong className='mt-2'>Dirección del responsable</strong> Avda. Rafael Cabrera 1, 3B CP 35001 Las Palmas
            </p>

            <p>
              <strong className='mt-2'>Finalidad</strong> Sus datos serán usados para poder atender sus solicitudes y prestarle nuestros servicios.
            </p>
            <p>
              <strong className='mt-2'>Publicidad</strong> Solo le enviaremos publicidad con su autorización previa, que podrá facilitarnos mediante la casilla correspondiente establecida al efecto.
            </p>

            <p>
              <strong className='mt-2'>Legitimación</strong> Únicamente trataremos sus datos con su consentimiento previo, que podrá facilitarnos mediante la casilla correspondiente establecida al efecto.
            </p>

            <p>
              <strong className='mt-2'>Destinatarios</strong> Con carácter general, sólo el personal de nuestra entidad que esté debidamente autorizado podrá tener conocimiento de la información que le pedimos.
            </p>

            <p>
              <strong className='mt-2'>Derechos</strong> Tiene derecho a saber qué información tenemos sobre usted, corregirla y eliminarla, tal y como se explica en la información adicional disponible en nuestra página web. Así mismo, también podrá ejercer el derecho de Portabilidad, solicitando el traspaso de su información a otra entidad.
            </p>

            <p>
              <strong className='mt-2'>Información adicional</strong> Más información en el apartado “Política de privacidad” de nuestra página web.
            </p>
          </div>
        </>}
    </>
  )
}
