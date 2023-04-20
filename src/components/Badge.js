export default function Badge ({ text }) {
  return (
    <span className="inline-flex items-center rounded-full px-4 py-1 text-lg font-medium text-black ring-1 ring-inset ring-black">
      { text }
    </span>
  )
}
