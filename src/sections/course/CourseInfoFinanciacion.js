import Button from '@/components/Button'

export default function CourseInfoFinanciacion ({ items }) {
  console.log(items)
  return (
    <div className='bg-white py-6
      flex flex-col-reverse lg:flex-row'>

      <div
        className='w-full h-[485px] max-lg:mt-5 md:mr-12'
        style={{
          backgroundImage: `url(${items.photo})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
      <div className="flex flex-col">
        <div className="border-b border-black pb-6">
          <div className="text-3xl font-bold mb-6">{items.isa.title}</div>
          <div className="text-2xl font-thin mb-2">{items.isa.subtitle}</div>
          <div className="text-xl font-thin">{items.isa.text}</div>
        </div>
        <div className="mt-5">
          <div className="text-3xl font-bold mb-6">{items.becas.title}</div>
          <div className="text-2xl font-thin mb-4">{items.becas.text}</div>
          <div className="text-lg font-thin mb-6">{items.becas.discount}</div>
          <Button text="Saber más" />
        </div>
      </div>
    </div>
  )
}
