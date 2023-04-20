import { ComputerDesktopIcon, BookOpenIcon, ArrowPathIcon, GlobeAltIcon, UserPlusIcon, CodeBracketSquareIcon, ChatBubbleLeftRightIcon, PowerIcon } from '@heroicons/react/24/outline'

export default function HorizontalCard ({ icon, text }) {
  function showIcon () {
    if (icon === 'practica') return ComputerDesktopIcon
    if (icon === 'conocimiento') return BookOpenIcon
    if (icon === 'actualizado') return ArrowPathIcon
    if (icon === 'red') return GlobeAltIcon
    if (icon === 'profesorado') return UserPlusIcon
    if (icon === 'proyectos') return CodeBracketSquareIcon
    if (icon === 'acelerada') return ChatBubbleLeftRightIcon
    return PowerIcon
  }

  const Icon = showIcon()
  return (
    <>
      <div className="flex border border-black h-[80px] w-[350px] lg:w-[385px] mx-auto my-2 lg:m-2 leading-[80px]">
        <div className="bg-black h-[79px] w-[79px] flex text-primary">
            <Icon className='h-[30px] m-auto'/>
        </div>
        <div className="pl-[24px]">
          { text }
        </div>
      </div>
    </>
  )
}
