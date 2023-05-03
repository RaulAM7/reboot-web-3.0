import CardList from '@/components/CardList'

export default function CourseInfoAdmissions ({ items }) {
  return (
    <div className="wrapper mt-12">
      <h2 className='text-3xl text-center font-extrabold my-12 hidden md:block'>Proceso de Admisiones</h2>

      <CardList cards={items.items} />
    </div>
  )
}
