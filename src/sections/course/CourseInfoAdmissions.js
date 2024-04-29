import CardList from '@/components/CardList'

export default function CourseInfoAdmissions ({ items }) {
  return (
    <div className="wrapper mt-12">
      <CardList cards={items?.items} />
    </div>
  )
}
