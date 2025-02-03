'use client'

// import { I18N } from '@/i18n'
import { v4 as id } from 'uuid'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import axios from 'axios'

import FormBar from '@/components/FormBar'
import FormHeader from '@/sections/form_header'
import Button from '@/components/Button'
import TextInput from '@/components/TextInput'
import EmailInput from '@/components/EmailInput'
import PhoneInput from '@/components/PhoneInput'
import SelectInput from '@/components/SelectInput'
import TextAreaInput from '@/components/TextAreaInput'
import CheckboxInput from '@/components/CheckboxInput'
import useLanguage from '@/hooks/useLanguage'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'

export default function ApplyForm () {
  const { I18N } = useLanguage()
  const { t } = useTranslation()

  const courses = t('bootcamps', { returnObjects: true })
  const router = useRouter()
  const query = useSearchParams()
  const queryBootcamp = query.get('bootcamp')
  const queryEdition = query.get('edition')

  // BOOTCAMP & EDITION STATES
  const [bootcamp, setBootcamp] = useState(false)
  const [edition, setEdition] = useState('')

  // USER DATA
  // const [age, setAge] = useState('')
  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')
  const [email, setEmail] = useState('')
  const [prefix, setPrefix] = useState('+34')
  const [phone, setPhone] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [gender, setGender] = useState([])
  const [knowledge, setKnowledge] = useState([])
  const [english, setEnglish] = useState([])
  const [employeeStatus, setEmployeeStatus] = useState([])
  const [know, setKnow] = useState('')
  const [why, setWhy] = useState('')
  const [consent, setConsent] = useState(false)
  const [advertise, setAdvertise] = useState(false)
  // For active campaign
  const [activeKey, setActiveKey] = useState(0)
  const [stageKey, setStageKey] = useState(0)

  useEffect(() => {
    if (queryBootcamp && queryEdition) {
      const [queryBootcampFull] = courses.filter(course => course.title === queryBootcamp)
      setBootcamp(queryBootcampFull)
      setEdition(queryEdition)
      const edition = queryBootcampFull?.editions?.filter(ed => ed.title === queryEdition)[0]
      setActiveKey(edition.activeKey)
      setStageKey(edition.stageKey)
    }
  }, [])

  useEffect(() => {
    if (know?.includes('Event') && bootcamp?.editions?.length) {
      setStageKey(bootcamp?.editions[0]?.eventStageKey)
    } else if (bootcamp?.editions?.length) {
      setStageKey(bootcamp?.editions[0]?.stageKey)
    }
  }, [know, bootcamp])

  // const selectBootcamp = e => {
  //   setBootcamp(courses.filter(course => course.title === e.target.innerText)[0])
  //   setActiveKey(bootcamp?.editions[0].activeKey)
  //   // setStageKey(bootcamp.editions[0].stagekey)
  //   setEdition(null)
  // }

  // Descomentar las otras dos funciones cuando tengamos mas de una edición
  // La función de abajo maneja para seleccionar la primera edicin que hay, para volver a lo anterior
  // descomentar ambas funciones y borrar esta
  const selectBootcamp = async (e) => {
    const selectedTitle = e.target.innerText
    const selectedCourse = courses.find(course => course.title === selectedTitle)

    if (selectedCourse) {
      setBootcamp(selectedCourse)

      // Asegúrate de que hay ediciones disponibles
      if (selectedCourse.editions && selectedCourse.editions.length > 0) {
        const editionSelected = selectedCourse.editions[0]
        console.log(editionSelected)
        setActiveKey(editionSelected.activeKey)
        setStageKey(editionSelected.stageKey)
      }
    }
  }

  // const selectEdition = e => {
  //   setEdition(e.target.innerText)
  //   setActiveKey(e.target.dataset.activekey)
  //   setStageKey(e.target.dataset.stagekey)
  // }

  const isInvalidPhone = () => {
    return phone.length !== 0 && phone.length < 9
  }
  const isInvalidEmail = () => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return email.length !== 0 && email.length && !re.test(String(email).toLowerCase())
  }

  const isValidGender = () => {
    return gender.length > 0
  }

  const isValidEmployeestatus = () => {
    return employeeStatus.length > 0
  }

  const formValidated = () => {
    return bootcamp && name && surname && email && isValidEmployeestatus() && isValidGender() && knowledge && english && !isInvalidEmail() && phone && !isInvalidPhone() && know && consent
  }

  const handleGender = (e, genderInput) => {
    if (e.target.checked) {
      setGender([genderInput])
    } else {
      setGender([])
    }
  }

  const handleEnglish = (e, englishInput) => {
    if (e.target.checked) {
      setEnglish([englishInput])
    } else {
      setEnglish([])
    }
  }

  const handleKnowledge = (e, knowledgeInput) => {
    if (e.target.checked) {
      setKnowledge([knowledgeInput])
    } else {
      setKnowledge([])
    }
  }

  const handleEmployeeStatus = (e, employeeStatusInput) => {
    if (e.target.checked) {
      setEmployeeStatus([employeeStatusInput])
    } else {
      setEmployeeStatus([])
    }
  }

  const validate = async () => {
    if (formValidated()) {
      await axios.post(
        'https://hooks.zapier.com/hooks/catch/4510970/bxbrcz6/',
        JSON.stringify({
          course: bootcamp.title,
          edition,
          activeKey,
          stageKey,
          name,
          surname,
          email,
          knowledge,
          english,
          gender,
          postalCode,
          employeeStatus,
          phone: `${prefix} ${phone}`,
          meetRebootknow: know,
          whyRebootExplain: why,
          sendInfo: advertise
        }))
      router.push('/applyForm/thanks')
    }
  }

  return (
    <>
      <FormBar />
      <FormHeader
        title={t('misc.applyForm.header')}
        desc={t('misc.applyForm.desc')}
      />
      <div className='h-full'>
        <form className='flex-column w-4/5 lg:w-3/5 m-auto'>
          <div className='pt-10 mb-5'>
            {/* MOSTRAR OPCIONES DE CURSOS */}
            <h2 className='text-black text-center text-3xl mt-10'>
              {t('misc.applyForm.curso')}
            </h2>
            <div className='mt-10 flex flex-col space-y-1 gap-6 lg:flex-row lg:space-y-0 justify-around'>
              {courses.map((course) => (
                <Button
                  key={id()}
                  text={course.title}
                  handleClick={selectBootcamp}
                  className={`min-w-[220px] hover:bg-secondary
                  ${
                    bootcamp.title === course.title
                      ? 'bg-secondary'
                      : 'bg-primary'
                  }`}
                />
              ))}
            </div>

            {/* {
              // MOSTRAR OPCIONES DE EDICIONES
              bootcamp && bootcamp.editions && (
                <>
                  <h2 className='text-black text-center text-xl mt-10'>
                    {I18N.misc.applyForm.edicion}
                  </h2>
                  <div className='mt-5 flex justify-around'>
                    {bootcamp.editions.map((edition1) => (
                      <button
                        key={id()}
                        type='button'
                        className={`hover:bg-secondary text-center gap-x-1.5 px-3 py-2
                      text-sm font-semibold  shadow-sm text-black
                      ${
                        edition === edition1.title
                          ? 'bg-secondary'
                          : 'bg-primary'
                      }`}
                        onClick={selectEdition}
                        data-activekey={edition1.activeKey}
                        data-stagekey={edition1.stageKey}
                      >
                        {edition1.title}
                      </button>
                    ))}
                  </div>
                </>
              )
            } */}
          </div>

          <div className='border-b border-gray-900/10 pb-12 flex-column'>
            {bootcamp && bootcamp.editions && (
              <TextInput
                label={t('misc.applyForm.inputNombre')}
                value={name}
                name='first-name'
                placeholder='Reboot'
                autofocus={true}
                handleChange={(e) => {
                  setName(e.target.value)
                }}
              />
            )}
            {name && (
              <TextInput
                label={t('misc.applyForm.inputApellido')}
                value={surname}
                name='last-name'
                placeholder='Academy'
                handleChange={(e) => {
                  setSurname(e.target.value)
                }}
              />
            )}
            {surname && (
              <EmailInput
                value={email}
                handleChange={(e) => {
                  setEmail(e.target.value)
                }}
                validation={isInvalidEmail}
              />
            )}
            {!isInvalidEmail() && email && (
              <PhoneInput
                prefixValue={prefix}
                phoneValue={phone}
                validation={() => phone.length !== 0 && phone.length < 9}
                handlePrefixChange={(e) => {
                  setPrefix(e.target.value)
                }}
                handlePhoneChange={(e) => {
                  setPhone(e.target.value)
                }}
              />
            )}
            {/* {!isInvalidPhone() && phone && (
              <TextInput
                label={I18N.misc.applyForm.inputEdad}
                value={age}
                name='age'
                placeholder={I18N.misc.applyForm.inputEdad}
                handleChange={(e) => {
                  setAge(e.target.value)
                }}
              />
            )} */}
            {!isInvalidPhone() && phone && (
              <div className='mt-6 space-y-6'>
                <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
                  {t('misc.applyForm.genero.label')}
                </label>
                <div className='flex flex-row justify-around'>
                  <CheckboxInput
                    label={t('misc.applyForm.genero.gen1')}
                    value={gender.includes(
                      `${t('misc.applyForm.genero.gen1')}`
                    )}
                    handleChange={(e) =>
                      handleGender(e, `${t('misc.applyForm.genero.gen1')}`)
                    }
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.genero.gen2')}
                    value={gender.includes(
                      `${t('misc.applyForm.genero.gen2')}`
                    )}
                    handleChange={(e) =>
                      handleGender(e, `${t('misc.applyForm.genero.gen2')}`)
                    }
                  />
                </div>
              </div>
            )}
            {gender.length > 0 && (
              <div className='mt-6 space-y-6'>
                <TextInput
                  label={t('misc.applyForm.postalCode')}
                  value={postalCode}
                  name='postal-code'
                  placeholder='35XXX'
                  handleChange={(e) => {
                    setPostalCode(e.target.value)
                  }}
                />
                <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
                  {t('misc.applyForm.inputEstudios.label')}
                </label>
                <div className='flex flex-row justify-around'>
                  <CheckboxInput
                    label={t('misc.applyForm.inputEstudios.grado')}
                    value={knowledge.includes(
                      `${t('misc.applyForm.inputEstudios.grado')}`
                    )}
                    handleChange={(e) =>
                      handleKnowledge(
                        e,
                        `${t('misc.applyForm.inputEstudios.grado')}`
                      )
                    }
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.inputEstudios.fp')}
                    value={knowledge.includes(
                      `${t('misc.applyForm.inputEstudios.fp')}`
                    )}
                    handleChange={(e) =>
                      handleKnowledge(
                        e,
                        `${t('misc.applyForm.inputEstudios.fp')}`
                      )
                    }
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.inputEstudios.otros')}
                    value={knowledge.includes(
                      `${t('misc.applyForm.inputEstudios.otros')}`
                    )}
                    handleChange={(e) =>
                      handleKnowledge(
                        e,
                        `${t('misc.applyForm.inputEstudios.otros')}`
                      )
                    }
                  />
                </div>
              </div>
            )}
            {knowledge.length > 0 && (
              <div className='mt-6 space-y-6'>
                <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
                  {t('misc.applyForm.inputIngles.label')}
                </label>
                <div className='flex flex-row justify-around'>
                  <CheckboxInput
                    label={t('misc.applyForm.inputIngles.alto')}
                    value={english.includes(
                      `${t('misc.applyForm.inputIngles.alto')}`
                    )}
                    handleChange={(e) =>
                      handleEnglish(
                        e,
                        `${t('misc.applyForm.inputIngles.alto')}`
                      )
                    }
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.inputIngles.medio')}
                    value={english.includes(
                      `${t('misc.applyForm.inputIngles.medio')}`
                    )}
                    handleChange={(e) =>
                      handleEnglish(
                        e,
                        `${t('misc.applyForm.inputIngles.medio')}`
                      )
                    }
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.inputIngles.bajo')}
                    value={english.includes(
                      `${t('misc.applyForm.inputIngles.bajo')}`
                    )}
                    handleChange={(e) =>
                      handleEnglish(
                        e,
                        `${t('misc.applyForm.inputIngles.bajo')}`
                      )
                    }
                  />
                </div>
              </div>
            )}
            {english.length > 0 && (
              <div className='mt-6 space-y-6'>
                <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
                  {t('misc.applyForm.empleo')}
                </label>
                <div className='flex flex-row justify-around'>
                  <CheckboxInput
                    label={t('misc.buttons.yes')}
                    value={employeeStatus.includes(`${t('misc.buttons.yes')}`)}
                    handleChange={(e) =>
                      handleEmployeeStatus(e, `${t('misc.buttons.yes')}`)
                    }
                  />
                  <CheckboxInput
                    label={t('misc.buttons.no')}
                    value={employeeStatus.includes(`${t('misc.buttons.no')}`)}
                    handleChange={(e) =>
                      handleEmployeeStatus(e, `${t('misc.buttons.no')}`)
                    }
                  />
                </div>
              </div>
            )}
            {employeeStatus.length > 0 && (
              <SelectInput
                label={t('misc.applyForm.how.heading')}
                value={know}
                handleChange={(e) => {
                  setKnow(e.target.value)
                }}
                options={Object.values(t('misc.applyForm.how.options', { returnObjects: true }))}
              />
            )}
            {know && (
              <>
                <TextAreaInput
                  label={t('misc.applyForm.know.label')}
                  value={why}
                  placeholder={t('misc.applyForm.know.placeholder')}
                  handleChange={(e) => {
                    setWhy(e.target.value)
                  }}
                />
                <label className='block text-xl font-medium leading-6 text-gray-900 mt-5'>
                  {t('misc.applyForm.know.questions')}
                </label>
              </>
            )}
          </div>
          {know && (
            <div className='border-b border-gray-900/10 pb-12'>
              <div className='mt-5 space-y-10'>
                <div className='border-2 border-black p-3 text-sm'>
                  {t('misc.applyForm.know.textPrivacyPolicy')}
                  <Link href='/legal/policy-privacy' className='underline text-blue-600'>
                    {t('misc.applyForm.know.linkPrivacyPolicy')}
                  </Link>
                </div>
                <div className='mt-6 space-y-6'>
                  <CheckboxInput
                    label={t('misc.applyForm.know.consent')}
                    value={consent}
                    handleChange={(e) => {
                      setConsent(e.target.checked)
                    }}
                    autofocus={true}
                  />
                  <CheckboxInput
                    label={t('misc.applyForm.know.advertise')}
                    value={advertise}
                    handleChange={(e) => {
                      setAdvertise(e.target.checked)
                    }}
                  />
                </div>
              </div>
              <div className='py-5 flex justify-center'>
                <Button
                  disabled={!formValidated()}
                  black={!formValidated()}
                  primary={formValidated()}
                  text={I18N.misc.buttons.apply}
                  handleClick={validate}
                  className={`w-3/5 min-w-2/5 h-16 ${
                    formValidated() ? 'hover:bg-secondary' : ''
                  }`}
                />
              </div>
            </div>
          )}
        </form>
      </div>
    </>
  )
}
