import Image from 'next/image'
import React from 'react'

export const ProjectsCard = ({ project, idx }) => {
  return (
    <div
      className='
      max-w-[1940px] mx-auto w-full
      flex flex-col items-center justify-center'
    >
      <div
        className={`flex flex-col ${
          idx % 2 === 0 ? 'lg:flex-row-reverse ' : 'lg:flex-row'
        }  items-center w-full overflow-hidden bg-creme 3xl:border-[0.5px]`}
      >
        <div
          className='
            w-full overflow-hidden
            h-1/2 lg:h-auto lg:w-1/2 min-h-[360px] '
        >
          <Image
            src={project.image}
            alt={project.title}
            className='w-full h-full object-contain object-center'
            width={200}
            height={100}
            sizes='(max-width: 1024px) 100vw, (max-width: 1536px) 50vw, full'
          />
        </div>

        <div
          className='
            flex flex-col gap-6 lg:gap-12 justify-center text-center
            min-h-[360px] w-full
            px-6 md:px-16 py-10 lg:py-0 lg:mt-12 lg:w-1/2 '
        >
          {project.logo
            ? (
            <img
              src={project.logo}
              alt={project.title}
              className='mx-auto w-auto h-14 md:h-auto object-cover object-center'
            />
              )
            : (
            <h2 className='text-8xl font-bold'>{project.title}</h2>
              )}
          <p className='lg:mt-4 text-xl sm:text-2xl leading-[1.2] md:text-3xl text-start md:leading-8'>
            {project.description}
          </p>
        </div>
      </div>
    </div>
  )
}
