export default function Badge ({ text, className }) {
  return (
    <span id="badge" className={`inline-flex items-center rounded-full px-2 md:px-4 py-1 text-base md:text-xl ml-0 font-thin text-black ring-1 ring-inset ring-black ${className}`}>
      { text }
    </span>
  )
}
