export default function Button ({ className, text }) {
  return (
    <button
      type="button"
      className={`${className} relative inline-flex items-center gap-x-1.5 bg-primary px-3 py-2 text-sm font-semibold  shadow-sm text-black`}
    >
      { text }
    </button>
  )
}
