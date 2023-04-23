'use client'

import TopHeader from '@/components/TopHeader'
import { I18N } from '@/i18n'
import { useState } from 'react'
import { v4 as id } from 'uuid'

function getUniqueTags (objects) {
  const uniqueTags = new Set()

  for (const obj of objects) {
    if (Array.isArray(obj.tags)) {
      for (const tag of obj.tags) {
        uniqueTags.add(tag)
      }
    }
  }

  return [
    { name: 'ALL', href: '#', current: true },
    ...Array.from(uniqueTags).map(tag => ({ name: tag, href: '#', current: false }))
  ]
}

function classNames (...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Team () {
  const members = I18N.team.members
  const [filter, setFilter] = useState(0)
  const tabs = getUniqueTags(members)

  const changeTab = (current) => {
    setFilter(current)
  }

  return (
    <>
      <TopHeader
        {...I18N.team.heading}
      />

      <div className='bg-white pt-2 pb-96'>
        <div className="border-b border-gray-300 pb-5 sm:pb-0 ">
          <div className="mt-3 sm:mt-4">
            {/* MOBILE */}
            <div className="sm:hidden">
              <label htmlFor="current-tab" className="sr-only text-white">
                Select a tab
              </label>
              <select
                id="current-tab"
                name="current-tab"
                className="block mx-auto rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-primary focus:outline-none focus:ring-primary sm:text-sm"
                defaultValue={0}
              >
                {tabs.map((tab) => (
                  <option key={tab.name} className='capitalize'>{tab.name}</option>
                ))}
              </select>
            </div>

            {/* TABLET & DESKTOP */}
            <div className="hidden sm:block wrapper bg-white">
              <nav className="-mb-px flex space-x-8">
                {tabs.map((tab, idx) => (
                  <a
                    key={tab.name}
                    onClick={() => changeTab(idx)}
                    className={classNames(
                      idx === filter
                        ? 'border-secondary text-secondary font-extrabold'
                        : 'border-transparent text-gray-500 hover:border-gray-500 hover:text-gray-700',
                      'whitespace-nowrap border-b-2 px-1 pb-4 text-lg capitalize'
                    )}
                    aria-current={tab.current ? 'page' : undefined}
                  >
                    {tab.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="wrapper">
          {members
            .filter(member => member.tags?.includes(tabs[filter].name))
            .map(member => (
              <div key={id()}>{member.name}</div>
            ))}
        </div>
      </div>
    </>
  )
}
