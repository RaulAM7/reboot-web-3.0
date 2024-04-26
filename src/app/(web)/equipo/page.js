/* eslint-disable space-before-function-paren */
'use client'

import TopHeader from '@/components/TopHeader'
import TeamCard from '@/components/TeamCard'
// import { I18N } from '@/i18n'
import { useState } from 'react'
import { v4 as id } from 'uuid'
import { classNames, capitalize } from '@/utils/'
import useLanguage from '@/hooks/useLanguage'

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
    ...Array.from(uniqueTags).map((tag) => ({
      name: tag,
      href: '#',
      current: false
    }))
  ]
}

export default function Team () {
  const { I18N } = useLanguage()
  const members = I18N.team.members
  const [filter, setFilter] = useState(0)
  const tabs = getUniqueTags(members)

  const changeTab = (current) => {
    setFilter(current)
  }

  return (
    <>
      <TopHeader {...I18N.team.heading} />

      <div className="bg-white pt-2 pb-6">
        <div className="border-b border-gray-300 pb-5 sm:pb-0 ">
          <div className="mt-3 sm:mt-4">
            {/* TAB SELECTOR - MOBILE  */}
            <div className="sm:hidden">
              <select
                id="current-tab"
                name="current-tab"
                className="block mx-auto rounded-md border-gray-300 py-2 pl-3 pr-10 text-2xl focus:border-primary focus:outline-none focus:ring-primary"
                onChange={(e) => changeTab(e.target.value)}
                value={filter}
              >
                {tabs.map((tab, idx) => (
                  <option key={id()} value={idx}>
                    {capitalize(tab.name)}
                  </option>
                ))}
              </select>
            </div>

            {/* TAB SELECTOR - TABLET & DESKTOP  */}
            <div className="hidden sm:block wrapper bg-white border-b-2">
              <nav className="-mb-px flex sm:space-x-2 lg:space-x-8">
                {tabs.map((tab, idx) => (
                  <a
                    key={tab.name}
                    onClick={() => changeTab(idx)}
                    className={classNames(
                      idx === filter
                        ? 'border-secondary text-secondary font-extrabold'
                        : 'border-transparent text-gray-500 hover:border-gray-500 hover:text-gray-700',
                      'whitespace-nowrap px-1 pb-4 md:text-2xl capitalize'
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
          <div className="bg-white w-full">
            <div className="wrapper flex flex-wrap sm-max:gap-10 justify-start px-6 lg:p-0">
              {tabs[filter].name === 'ALL'
                ? members
                  .map(member => (
                    <TeamCard key={id()} {...member} />
                  ))
                : members
                  .filter(member => member.tags?.includes(tabs[filter].name))
                  .map(member => (
                    <TeamCard key={id()} {...member} />
                  ))
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
