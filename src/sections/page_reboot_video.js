'use client'
import { PlayCircleIcon } from '@heroicons/react/24/solid'
import { useState, useRef } from 'react'

export default function PageRebootVideo () {
  const [play, setPlay] = useState(false)
  const videoRef = useRef(null)
  const playVideo = () => {
    setPlay(true)
    if (videoRef.current) {
      videoRef.current.play()
    }
  }
  const pauseVideo = () => {
    setPlay(false)
  }

  return (
    <div className='w-full flex justify-center items-center'>
      <div className=' relative '>
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  z-10 text-white ${
            play ? 'hidden' : 'visible'
          }`}
        >
          <PlayCircleIcon width='100' onClick={playVideo} />
        </div>
        <video
          ref={videoRef}
          controls={play}
          className='w-screen h-full object-cover'
          loop
          src='/video_reboot.mp4'
          onPause={pauseVideo}
        />
      </div>
    </div>
  )
}
