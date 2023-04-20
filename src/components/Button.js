export default function Button ({ className, text, light, secondary }) {
  if (light) {
    className += ' bg-white'
  } else if (secondary) {
    className += ' bg-secondary'
  } else {
    className += ' bg-primary'
  }

  return (
    <button
      type="button"
      className={`${className} relative inline-flex items-center gap-x-1.5  px-3 py-2 text-sm font-semibold  shadow-sm text-black`}
    >
      { text }
    </button>
  )
}
