import { ComputerDesktopIcon, BookOpenIcon, ArrowPathIcon, GlobeAltIcon, UserPlusIcon, CodeBracketSquareIcon, ChatBubbleLeftRightIcon, PowerIcon, ArrowTopRightOnSquareIcon, MapPinIcon, AcademicCapIcon, ForwardIcon, PlayIcon, LightBulbIcon, UsersIcon, PencilIcon, CurrencyEuroIcon, CalendarIcon, ClockIcon, InformationCircleIcon } from '@heroicons/react/24/outline'

export default function Icon ({ icon = 'power-icon', className }) {
  return (
    <>
      { icon === 'power-icon' && <PowerIcon className={className} />}
      { icon === 'computer-desktop' && <ComputerDesktopIcon className={className} />}
      { icon === 'forward' && <ForwardIcon className={className} />}
      { icon === 'light-bulb' && <LightBulbIcon className={className} />}
      { icon === 'pencil' && <PencilIcon className={className} />}
      { icon === 'users' && <UsersIcon className={className} />}
      { icon === 'play' && <PlayIcon className={className} />}
      { icon === 'book-open' && <BookOpenIcon className={className}/> }
      { icon === 'arrow-path' && <ArrowPathIcon className={className}/> }
      { icon === 'globe-alt' && <GlobeAltIcon className={className}/> }
      { icon === 'user-plus' && <UserPlusIcon className={className}/> }
      { icon === 'code-bracket' && <CodeBracketSquareIcon className={className}/> }
      { icon === 'chat-bubble-left-right' && <ChatBubbleLeftRightIcon className={className}/> }
      { icon === 'arrow-top-right-on-square' && <ArrowTopRightOnSquareIcon className={className}/> }
      { icon === 'map-pin' && <MapPinIcon className={className}/> }
      { icon === 'academic-cap' && <AcademicCapIcon className={className} /> }
      { icon === 'currency-euro' && <CurrencyEuroIcon className={className} /> }
      { icon === 'calendar' && <CalendarIcon className={className} /> }
      { icon === 'clock' && <ClockIcon className={className} /> }
      { icon === 'information-circle' && <InformationCircleIcon className={className} /> }
    </>
  )
}
