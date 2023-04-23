export default function Badge ({ text, className }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 md:px-4 py-1 text-sm md:text-md ml-0 font-thin text-black ring-1 hover:bg-gray-200 ring-inset ring-black ${className}`}>
      { text }
    </span>
  )
}
