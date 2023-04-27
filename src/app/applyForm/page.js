'use client'

import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'
import { useState } from 'react'

import Button from '@/components/Button'
import Link from 'next/link'

// import { ExclamationCircleIcon } from '@heroicons/react/20/solid'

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
        return <Button key={id()} text={edition.title} handleClick={selectEdition} className={`hover:bg-secondary ${selectedEdition === edition ? 'bg-secondary' : 'bg-primary'}`} />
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

  const validate = () => {
    console.log({
      course: selectedBootcamp,
      edition: selectedEdition,
      name,
      lastName,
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
    if (bootcamp && edition && name && lastName && email && phone && know && consent) {
      console.log('Ok')
      // const zappierJson = {
      //   // formatCourse: formatCourseActive,
      //   course: selectedBootcamp,
      //   edition: selectedEdition,
      //   name,
      //   lastName,
      //   email,
      //   activeKey:,
      //   stageKey:,
      //   phone: `${prefix} ${phone}`,
      //   meetReboot: `${know}`,
      //   whyRebootExplain: why,
      //   sendInfo: advertise,
      //   lang: localStorage.getItem('lang') || 'es'
      // }
      // makeZappierRequest(zappierJson)
    }
  }

  return (
    <form className='flex-column w-4/5 lg:w-3/5 m-auto'>
      <Link href='/'>
        <img className="m-auto my-10" src="/reboot_logo_dark.png" alt="Reboot Academy"></img>
      </Link>
      <div className="pt-10 pb-12 mb-10 bg-black">
        <h1 className="text-6xl sm:text-7xl leading-[65px] my-2 text-center text-primary">Reinicia tu carrera</h1>
        <h3 className="text-lg leading-6 text-gray-600 text-center text-white">
          Todo gran viaje empieza con un simple paso.<br />
          ¿Estás listo/a?
        </h3>

        <h2 className='text-white text-center text-xl mt-10'>En qué curso quieres participar?*</h2>
        <div className='mt-5 flex flex-col space-y-1 lg:flex-row lg:space-y-0 justify-around'>
          {renderBootcamps()}
        </div>

        {
          bootcamp &&
          <h2 className='text-white text-center text-xl mt-10'>En qué edición quieres participar?*</h2>
        }
        <div className='mt-5 flex justify-around'>
          {renderEditions()}
        </div>
      </div>

      <div className="border-b border-gray-900/10 pb-12 flex-column mb-10">
        {
          edition &&
          <div className="sm:col-span-3">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              Nombre*
            </label>
            <div className="mt-2">
              <input
                type="text"
                name="first-name"
                id="first-name"
                autoFocus
                placeholder='Reboot'
                className="overflow-auto block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                onChange={handleName}
              />
            </div>
          </div>
        }
        {
          name &&
          <div className="sm:col-span-3">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              Apellidos*
            </label>
            <div className="mt-2">
              <input
                type="text"
                name="last-name"
                id="last-name"
                placeholder='Academy'
                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                onChange={handleLastName}
              />
            </div>
          </div>
        }
        {
          lastName &&
          <div className="sm:col-span-3">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              Email*
            </label>
            <div className="relative mt-2 rounded-md shadow-sm">
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                className={`overflow-auto block w-full rounded-md border-0 py-1.5 pr-10 ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 ${isInvalidEmail() ? 'text-red-900 ring-red-300 focus:ring-red-500' : 'focus:ring-primary'}`}
                placeholder="reboot@academy.com"
                onChange={handleEmail}
              />
              {
                isInvalidEmail() &&
                <>
                  {/* <div className="absolute bottom-9 right-0 flex items-center pr-3">
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500" aria-hidden="true" />
                  </div> */}
                  <p className="mt-2 text-sm text-red-600" id="email-error">
                    Formato de email inválido
                  </p>
                </>
              }
            </div>
          </div>
        }
        {
          !isInvalidEmail() && email &&
          <div className="sm:col-span-3">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              Teléfono*
            </label>
            <div className="mt-2 rounded-md shadow-sm flex">
              <input
                type="text"
                name="phone"
                id="phone"
                value={prefix}
                className="pl-3 block w-1/6 mr-5 rounded-md border-0 py-1.5 ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 focus:ring-primary"
                placeholder="+34"
                onChange={handlePrefix}
              />
              <input
                type="number"
                name="phone"
                id="phone"
                value={phone}
                autoFocus
                className={`relative pl-3 block w-full rounded-md border-0 py-1.5 pr-10 ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 ${isInvalidPhone() ? 'text-red-900 ring-red-300 focus:ring-red-500' : 'focus:ring-primary'}`}
                placeholder="999 999 999"
                onChange={handlePhone}
              />
            </div>
            {
              isInvalidPhone() &&
              <>
                {/* <div className="absolute bottom-1px right-100 flex items-center pr-3">
                  <ExclamationCircleIcon className="h-5 w-5 text-red-500" aria-hidden="true" />
                </div> */}
                <p className="mt-2 text-sm text-red-600" id="email-error">
                  Formato de teléfono inválido
                </p>
              </>
            }
          </div>
        }
        {
          !isInvalidPhone() && phone &&
          <div className="sm:col-span-3">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              ¿Cómo nos conociste?*
            </label>
            <div className="mt-2">
              <select
                id="how-know"
                name="how-know"
                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:max-w-xs sm:text-sm sm:leading-6"
                value={know}
                autoFocus
                onChange={handleKnow}
              >
                <option value="Redes sociales">Redes sociales</option>
                <option value="Youtube o Google">Youtube o Google</option>
                <option value="Radio, prensa o TV">Radio, prensa o TV</option>
                <option value="Familia o amigo/as">Familia o amigo/as</option>
              </select>
            </div>
          </div>
        }
        {
          know &&
          <div className="col-span-full">
            <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
              ¿Por qué te gustaría estudiar en Reboot Academy?
            </label>
            <div className="mt-2">
              <textarea
                id="about"
                name="about"
                rows={3}
                className="resize-none block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                value={why}
                placeholder='Cuéntanos un poco!'
                onChange={handleWhy}
              />
            </div>
          </div>
        }
      </div>
      {
        consent &&
        <div className="py-5 flex justify-center bg-black">
          <Button
            text="Aplicar"
            handleClick={validate}
            className="hover:bg-secondary"
          />
        </div>
      }
      {
        know &&
        <div className="border-b border-gray-900/10 pb-12">
          <div className="mt-5 space-y-10">
            <div className="mt-6 space-y-6">
              <div className="relative flex gap-x-3">
                <div className="flex h-6 items-center">
                  <input
                    id="consentimiento"
                    name="consentimiento"
                    type="checkbox"
                    checked={consent}
                    onChange={handleConsent}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    autoFocus
                  />
                </div>
                <div className="text-sm leading-6">
                  <label htmlFor="consentimiento" className="font-medium text-gray-900">
                    Consiento el uso de mis datos para los fines indicados en la política de privacidad “SUS DATOS SEGUROS” disponibles en la web www.reboot.academy.*
                  </label>
                </div>
              </div>
              <div className="relative flex gap-x-3">
                <div className="flex h-6 items-center">
                  <input
                    id="publicidad"
                    name="publicidad"
                    type="checkbox"
                    checked={advertise}
                    onChange={handleAdvertise}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
                <div className="text-sm leading-6">
                  <label htmlFor="publicidad" className="font-medium text-gray-900">
                    Consiento el uso de mis datos personales para recibir publicidad de su entidad con opción a darme de baja en cualquier momento.
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  )
}
