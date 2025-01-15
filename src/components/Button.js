export default function Button ({ className, text, light, black, secondary, narrow, handleClick, disabled = false }) {
  if (light) {
    className += ' bg-white'
  } else if (black) {
    className += ' bg-black text-white'
  } else if (secondary) {
    className += ' bg-secondary text-white'
  } else {
    className += ' bg-primary border-2 border-primary hover:bg-transparent hover:border-2 hover:border-primary hover:text-primary'
  }

  if (narrow) className += ' h-10 px-4'
  else className += ' h-14 px-6'

  return (
    <button
      type="button"
      className={`${className} text-center text-lg md:text-xl font-bold shadow-sm rounded-md text-black min-w-[115px]`}
      disabled={disabled}
      onClick={handleClick}
    >
      { text }
    </button>
  )
}
