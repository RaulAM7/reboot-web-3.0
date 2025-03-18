export default function Button ({ className = '', text, light, outlined, black, secondary, narrow, handleClick, disabled = false }) {
  if (light) {
    className += ' bg-white'
  } else if (black) {
    className += ' bg-black text-white'
  } else if (secondary) {
    className += ' bg-secondary text-white'
  } else if (outlined) {
    className += ' bg-transparent border-2 border-primary text-primary hover:bg-primary hover:border-2 hover:border-primary hover:text-black'
  } else {
    className += ' bg-primary border-2 border-primary hover:bg-transparent hover:border-2 hover:border-primary hover:text-primary'
  }

  if (narrow) className += ' h-10 px-4'
  else className += ' h-14 px-6'

  return (
    <button
      type='button'
      className={`
        flex items-center justify-center md:min-w-[142px]
        ${className}  
        text-center text-lg pb-1 md:text-xl lg:text-2xl leading-[0.8] lg:tracking-tight font-bold text-black
        shadow-sm rounded-[4px]`}
      disabled={disabled}
      onClick={handleClick}
    >
      {text}
    </button>
  )
}
