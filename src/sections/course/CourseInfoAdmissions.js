import CardList from '@/components/CardList'

export default function CourseInfoAdmissions ({ items }) {
  return (
    <div className="paddingBody py-20">
      <CardList cards={items?.items} primaryColor/>
    </div>
  )
}
