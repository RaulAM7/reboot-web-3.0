import { v4 as id } from 'uuid'
import { Fragment, useState } from 'react'
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'
import useLanguage from '@/hooks/useLanguage'

export default function SelectList ({ label, value, name, placeholder, autofocus, handleChange, items }) {
  const { I18N } = useLanguage()
  const [selected, setSelected] = useState('')

  const handleSelection = (e) => {
    setSelected(e)
    handleChange(e)
  }

  return (
    <div className="relative sm:col-span-3">
      <label className="block text-xl font-medium leading-6 text-gray-900 mt-5">
        {label}
      </label>
      <div className="mt-2">
        <Listbox
          as="div"
          value={selected}
          onChange={handleSelection}
        >
          <Listbox.Button
            className="flex justify-between items-center w-full cursor-default rounded-md ring-1 ring-inset ring-gray-300  text-left px-3 py-1.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm sm:leading-6"
          >
            <span>{selected || <span className='text-gray-400'>{I18N.misc.select}</span>}</span>
            <span>
              <ChevronUpDownIcon className="h-5 w-5" aria-hidden="true"/>
            </span>
          </Listbox.Button>

          <Transition
            as={Fragment}
            enter='transition ease-in duration-200'
            enterFrom='opacity-0'
            enterTo='opacity-100'
            leave="transition ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options
              className='absolute w-full z-10 mt-2 py-1 max-h-60 overflow-auto rounded-md bg-white shadow-lg ring-1 ring-gray-300'
            >
              {items && items.map((i) => {
                return (<Listbox.Option
                  key={id()}
                  value={i}
                  className={({ active }) =>
                    `relative cursor-default select-none py-2 px-3 ${active ? 'bg-primary text-white' : 'text-gray-900'}`
                  }
                >
                  {({ selected, active }) => (
                    <div className={ selected ? 'flex justify-between' : ''}>
                      <span>{i}</span>
                      {selected && <CheckIcon className='h-5 w-5' />}
                    </div>
                  )}
                </Listbox.Option>)
              })}
            </Listbox.Options>
          </Transition>
        </Listbox>
      </div>
    </div>
  )
}
