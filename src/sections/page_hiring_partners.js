'use client'

import Heading from '@/components/Heading.js'
import Button from '@/components/Button.js'
import { v4 as id } from 'uuid'
import Link from 'next/link'

import AnimatedCarousel from '@/components/AnimatedCarousel'

export default function PageHiringPartners ({ heading, intro, logos, text, button }) {
  return (
    <>
      <Heading text={heading} />
      <div className="wrapper mb-6">
        <AnimatedCarousel items={ logos } />
        <p
          className='mt-6 font-light text-xl'
          dangerouslySetInnerHTML={{ __html: intro }}
        ></p>

        <div className='last:mb-6'>
          {text.map(p =>
            <p
              key={id()}
              className='first:my-3 last:mb-6 font-light text-xl'
              dangerouslySetInnerHTML={{ __html: p }}
            ></p>
          )}
        </div>

        <Link href='/reboot-partners' >
          <Button text={button} />
        </Link>
      </div>
    </>
  )
}
