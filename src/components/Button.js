export default function Button ({ className, text, light, black, secondary, handleClick, disabled = false }) {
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
      className={`${className} text-center gap-x-1.5 px-6 py-2 text-lg md:text-xl font-bold shadow-sm text-black`}
      disabled={disabled}
      onClick={handleClick}
    >
      { text }
    </button>
  )
}
