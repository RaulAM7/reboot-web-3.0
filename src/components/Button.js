export default function Button ({ className, text, light, black, secondary, handleClick }) {
  if (light) {
    className += ' bg-white'
  } else if (black) {
    className += ' bg-black text-white'
  } else if (secondary) {
    className += ' bg-secondary'
  } else {
    className += ' bg-primary'
  }

  return (
    <button
      type="button"
      className={`${className} relative text-center gap-x-1.5 px-3 py-2 text-sm font-semibold  shadow-sm text-black`}
      onClick={handleClick}
    >
      { text }
    </button>
  )
}
