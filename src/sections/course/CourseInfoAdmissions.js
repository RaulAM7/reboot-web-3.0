import CardList from '@/components/CardList'

export default function CourseInfoAdmissions ({ items }) {
  return (
    <div className=" pt-12 md:py-12">
      <CardList cards={items?.items} primaryColor/>
    </div>
  )
}
