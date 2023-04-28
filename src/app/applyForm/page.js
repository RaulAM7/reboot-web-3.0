'use client'

import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'
import { useState } from 'react'

import FormBar from '@/components/FormBar'
import FormHeader from '@/sections/form_header'
import ThanksHeader from '@/sections/thanks_header'
import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import SelectInput from '@/components/SelectInput'
import TextAreaInput from '@/components/TextAreaInput'
import CheckboxInput from '@/components/CheckboxInput'
import Link from 'next/link'

export default function ApplyForm () {
  const courses = I18N.bootcamps.courses

  const [bootcamp, setBootcamp] = useState(false)
  const [selectedBootcamp, setSelectedBootcamp] = useState(null)
  const [edition, setEdition] = useState('')
  const [selectedEdition, setSelectedEdition] = useState(null)
  const [name, setName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [know, setKnow] = useState('')
  const [why, setWhy] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)
  const [thanks, setThanks] = useState(false)

  const selectBootcamp = (e) => {
    const selected = courses.filter(course => {
      return course.title === e.target.innerText
    })
    setBootcamp(selected[0])
    setSelectedBootcamp(e.target.innerText)
    setSelectedEdition(null)
  }

  const renderBootcamps = () => {
    return courses.map(course => {
      return <Button key={id()} text={course.title} handleClick={selectBootcamp} className={`hover:bg-secondary ${selectedBootcamp === course.title ? 'bg-secondary' : 'bg-primary'}`} />
    })
  }

  const selectEdition = (e) => {
    setEdition(e.target.innerText)
    setSelectedEdition(e.target.innerText)
  }

  const renderEditions = () => {
    if (bootcamp.editions) {
      return bootcamp.editions.map(edition => {
        return <Button key={id()} text={edition.title} handleClick={selectEdition} className={`hover:bg-secondary ${selectedEdition === edition.title ? 'bg-secondary' : 'bg-primary'}`} />
      })
    }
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

  const handleKnow = (e) => {
    setKnow(e.target.value)
  }

  const handleWhy = (e) => {
    setWhy(e.target.value)
  }

  const handleConsent = (e) => {
    setConsent(e.target.checked)
  }

  const handleAdvertise = (e) => {
    setAdvertise(e.target.checked)
  }

  // const makeZappierRequest = (dealJson) => {
  //   const request = new XMLHttpRequest()
  //   return new Promise(function (resolve, reject) {
  //     request.onreadystatechange = function () {
  //       if (request.readyState !== 4) { return }
  //       if (request.status >= 200 && request.status < 300) {
  //         resolve(request)
  //       } else {
  //         reject(new Error({
  //           status: request.status,
  //           statusText: request.statusText
  //         }))
  //       }
  //     }
  //     request.open('POST', 'https://hooks.zapier.com/hooks/catch/4510970/bxbrcz6/', true)
  //     request.send(JSON.stringify(dealJson))
  //   })
  // }

  const validate = async () => {
    console.log({
      course: selectedBootcamp,
      edition: selectedEdition,
      name,
      surname: lastName,
      email,
      activeKey: 'none',
      stageKey: 'none',
      phone: `${prefix} ${phone}`,
      meetReboot: `${know}`,
      whyRebootExplain: why,
      sendInfo: advertise,
      lang: localStorage.getItem('lang') || 'es'
    }
    )
    if (bootcamp && edition && name && lastName && email && !isInvalidEmail() && phone && !isInvalidPhone() && know && consent) {
      console.log('Ok')
      // const zappierJson = {
      //   // formatCourse: formatCourseActive,
      //   course: selectedBootcamp,
      //   edition: selectedEdition,
      //   name,
      //   surname: lastName,
      //   email,
      //   activeKey:,
      //   stageKey:,
      //   phone: `${prefix} ${phone}`,
      //   meetReboot: `${know}`,
      //   whyRebootExplain: why,
      //   sendInfo: advertise,
      //   lang: localStorage.getItem('lang') || 'es'
      // }
      // await makeZappierRequest(zappierJson)
      setThanks(true)
    }
  }

  return (
    <>
      <FormBar />
      {
        !thanks &&
        <>
          <FormHeader
            title="Reinicia tu carrera"
            desc="Todo gran viaje empieza con un simple paso. ¿Estás listo/a?"
          />
          <div className="h-full">
            <form className='flex-column w-4/5 lg:w-3/5 m-auto form-container'>
              <div className="pt-10 mb-5">
                {/* MOSTRAR OPCIONES DE CURSOS */}
                <h2 className='text-black text-center text-xl mt-10'>En qué curso quieres participar?*</h2>
                <div className='mt-5 flex flex-col space-y-1 lg:flex-row lg:space-y-0 justify-around'>
                  {renderBootcamps()}
                </div>

                {
                  // MOSTRAR OPCIONES DE EDICIONES
                  bootcamp &&
                  <>
                    <h2 className='text-black text-center text-xl mt-10'>En qué edición quieres participar?*</h2>
                    <div className='mt-5 flex justify-around'>
                      {renderEditions()}
                    </div>
                  </>
                }
              </div>

              <div className="border-b border-gray-900/10 pb-12 flex-column">
                {
                  edition &&
                  <TextInput
                    label="Nombre*"
                    value={name}
                    name="first-name"
                    placeholder="Reboot"
                    autofocus={true}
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
                {
                  !isInvalidPhone() && phone &&
                  <SelectInput
                    label="¿Cómo nos conociste?*"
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
                    label="¿Por qué te gustaría estudiar en Reboot Academy?"
                    value={why}
                    placeholder="Cuéntanos un poco!"
                    handleChange={handleWhy} />
                }
              </div>
              {
                know &&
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
                know &&
                <div className="py-5 flex justify-center">
                  <Button
                    text="Aplicar"
                    handleClick={validate}
                    className="hover:bg-secondary w-1/5 h-16"
                  />
                </div>
              }
            </form>
          </div>
        </>
      }
      {
        thanks &&
        <>
          <ThanksHeader
            title="¡Muchas gracias!"
            desc="En las próximas 24 / 48 horas nuestro equipo de Admisiones se pondrá en contacto contigo para aclarar todas las preguntas que puedas tener sobre el bootcamp y contarte nuestras novedades mas recientes: nuevos cursos, becas, etc."
          />
          <div className="my-5 flex justify-center">
            <Link href="/" className='w-full flex justify-center'>
              <Button
                text="Volver"
                className="hover:bg-secondary w-1/5 h-16"/>
            </Link>
          </div>
        </>
      }
    </>
  )
}
