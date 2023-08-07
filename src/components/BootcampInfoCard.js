import Button from './Button'

export default function BootcampInfoCard () {
  return (
    <div className='hidden lg:flex flex-col p-8 w-full lg:w-1/2 bg-primary'>
      <div className='text-black text-3xl md:text-5xl font-extrabold'>
        Te ayudamos a escoger el bootcamp que más te representa.
      </div>
      <div className='my-4 grow text-base md:text-xl font-normal'>
        Platea sit magna dignissim non gravida velit massa senectus. Varius risus placerat sed egestas elit adipiscing sed aenean ullamcorper. Eget ultricies accumsan faucibus tortor. Vulputate commodo ultricies pulvinar sagittis lectus. Mauris at aliquet tempus non nisl morbi quisque erat eget. Eget sed sit arcu vel sed nibh at mus. Fusce mi sapien velit lectus venenatis tempor et.
      </div>
      <div className='mt-8 text-xl'>
        <div>
          <Button black text="Escoge tu bootcamp" />
        </div>
      </div>
    </div>
  )
}
