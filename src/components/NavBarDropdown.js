'use client'
import { v4 as id } from 'uuid'

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { Transition } from '@headlessui/react'

import { classNames } from '@/utils/'

export default function NavBarDropdown ({ item, current, list, white }) {
  const [dropdown, setDropdown] = useState(false)
  const classes = classNames(
    'lg:px-1 py-2 text-lg lg:text-2xl font-medium',
    item?.href === current
      ? 'text-primary border-b-[1px] border-primary text-lg lg:text-2xl'
      : white
        ? 'text-black hover:border-cyan-800 hover:border-b-[1px] hover:text-primary'
        : 'text-gray-400 hover:border-cyan-800 hover:border-b-[1px] hover:text-primary'
  )

  return (
    <div className='relative'>
      <Link
        href={item?.href}
        className={classes}
        aria-current={current === '/cursos' ? 'page' : undefined}
        onMouseEnter={() => setDropdown(true)}
        onMouseLeave={() => setDropdown(false)}
      >
        {item?.name}
      </Link>

      <Transition
        show={dropdown}
        as={Fragment}
        enter='transition ease-out duration-100'
        enterFrom='transform opacity-0 scale-95'
        enterTo='transform opacity-100 scale-100'
        leave='transition ease-in duration-75'
        leaveFrom='transform opacity-100 scale-100'
        leaveTo='transform opacity-0 scale-95'
      >
        <div
          className='absolute left-0 z-10 mt-2 w-80 md:w-96 origin-top-left  bg-black/90 text-white'
          onMouseEnter={() => setDropdown(true)}
          onMouseLeave={() => setDropdown(false)}
        >
          <div className='relative grid'>
            {list &&
              list.map((i) => (
                <Link
                  key={id()}
                  href={`/cursos/${i.url}`}
                  prefetch={true}
                  className='text-xl md:text-2xl hover:text-primary p-4'
                >
                  {i.title}
                </Link>
              ))}
          </div>
        </div>
      </Transition>
    </div>
  )
}
