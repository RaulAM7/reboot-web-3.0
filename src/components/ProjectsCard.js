import Image from 'next/image'
import React, { useState } from 'react'

export const ProjectsCard = ({ project, idx }) => {
  const [loaded, setLoaded] = useState(false)
  return (
    <div
      className='
      max-w-[1940px] mx-auto w-full
      flex flex-col items-center justify-center'
    >
      <div
        className={`flex flex-col ${
          idx % 2 === 0 ? 'lg:flex-row ' : 'lg:flex-row-reverse'
        }  items-center w-full overflow-hidden bg-creme 3xl:border-[0.5px]`}
      >
        <div
          className='
            w-full overflow-hidden
            h-1/2 lg:h-auto lg:w-1/2 min-h-[400px] lg:min-h-[800px]'
        >
          <Image
            src={project?.image}
            alt={project?.title}
            className={`w-full h-full object-contain object-center transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            width={200}
            height={100}
            quality={80}
            sizes='(max-width: 1024px) 100vw, (max-width: 1536px) 50vw, full'
            onLoadingComplete={() => setLoaded(true)}
          />
        </div>

        <div
          className='
            flex flex-col gap-6 lg:gap-12 justify-center text-center
            min-h-[360px] w-full
            px-6 md:px-12 md:pb-8 xl:pb-0 xl:px-16 py-10 lg:py-0 lg:mt-8 lg:w-1/2 '
        >
          {project.logo
            ? (
            <img
              src={project.logo}
              alt={project.title}
              className={`mx-auto w-auto ${
                project.title === 'Hi Card' ? 'h-28' : 'h-12'
              }  md:h-auto object-cover object-center`}
            />
              )
            : (
            <h2 className='text-8xl font-bold'>{project.title}</h2>
              )}
          <div className='leading-[1.2] xl:leading-7'>
            {project.description.map((text, idx) => (
              <p
                key={idx}
                className='text-xl sm:text-2xl xl:text-3xl text-start '
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
