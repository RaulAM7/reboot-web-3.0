import { ComputerDesktopIcon, BookOpenIcon, ArrowPathIcon, GlobeAltIcon, UserPlusIcon, CodeBracketSquareIcon, ChatBubbleLeftRightIcon, PowerIcon, ArrowTopRightOnSquareIcon, MapPinIcon, AcademicCapIcon } from '@heroicons/react/24/outline'

export default function Icon ({ icon = 'power-icon', className }) {
  return (
    <>
      { icon === 'power-icon' && <PowerIcon className={className} />}
      { icon === 'computer-desktop' && <ComputerDesktopIcon className={className} />}
      { icon === 'book-open' && <BookOpenIcon className={className}/> }
      { icon === 'arrow-path' && <ArrowPathIcon className={className}/> }
      { icon === 'globe-alt' && <GlobeAltIcon className={className}/> }
      { icon === 'user-plus' && <UserPlusIcon className={className}/> }
      { icon === 'code-bracket' && <CodeBracketSquareIcon className={className}/> }
      { icon === 'chat-bubble-left-right' && <ChatBubbleLeftRightIcon className={className}/> }
      { icon === 'arrow-top-right-on-square' && <ArrowTopRightOnSquareIcon className={className}/> }
      { icon === 'map-pin' && <MapPinIcon className={className}/> }
      { icon === 'academic-cap' && <AcademicCapIcon className={className}/> }
    </>
  )
}
