import CardList from '@/components/CardList'

export default function CourseInfoAdmissions ({ items }) {
  return (
    <div className="paddingBody">
      <CardList cards={items?.items} />
    </div>
  )
}
