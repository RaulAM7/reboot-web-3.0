import {
  RocketLaunchIcon,
  ComputerDesktopIcon,
  BookOpenIcon,
  ArrowPathIcon,
  GlobeAltIcon,
  UserPlusIcon,
  CodeBracketSquareIcon,
  ChatBubbleLeftRightIcon,
  PowerIcon,
  ArrowTopRightOnSquareIcon,
  MapPinIcon,
  AcademicCapIcon,
  ForwardIcon,
  PlayIcon,
  LightBulbIcon,
  UsersIcon,
  PencilIcon,
  CurrencyEuroIcon,
  CalendarIcon,
  ClockIcon,
  InformationCircleIcon,
  ServerStackIcon,
  DevicePhoneMobileIcon,
  SwatchIcon,
  ShoppingCartIcon,
  PresentationChartLineIcon,
  ChevronLeftIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { AceleratedLearningIcon, CoinsIcon, FileCodeIcon, FileReadIcon, LaptopCheckIcon, NetworkIcon } from './CustomIcons'

export default function Icon ({
  icon = 'power-icon',
  className,
  strokeWidth = 1.5
}) {
  return (
    <>
      {icon === 'power-icon' && <PowerIcon className={className} />}
      {icon === 'computer-desktop' && (
        <ComputerDesktopIcon className={className} />
      )}
      {icon === 'forward' && <ForwardIcon className={className} />}
      {icon === 'light-bulb' && <LightBulbIcon className={className} />}
      {icon === 'pencil' && <PencilIcon className={className} />}
      {icon === 'users' && <UsersIcon className={className} />}
      {icon === 'play' && <PlayIcon className={className} />}
      {icon === 'book-open' && (
        <BookOpenIcon className={className} strokeWidth={strokeWidth} />
      )}
      {icon === 'arrow-path' && <ArrowPathIcon className={className} />}
      {icon === 'globe-alt' && <GlobeAltIcon className={className} />}
      {icon === 'user-plus' && <UserPlusIcon className={className} />}
      {icon === 'code-bracket' && (
        <CodeBracketSquareIcon
          className={`${className} md:w-[38px] md:h-[38px] lg:min-w-[38px] lg:min-h-[38px]`}
          strokeWidth={strokeWidth}
        />
      )}
      {icon === 'chat-bubble-left-right' && (
        <ChatBubbleLeftRightIcon className={className} />
      )}
      {icon === 'arrow-top-right-on-square' && (
        <ArrowTopRightOnSquareIcon className={className} />
      )}
      {icon === 'map-pin' && <MapPinIcon className={className} />}
      {icon === 'academic-cap' && <AcademicCapIcon className={className} />}
      {icon === 'currency-euro' && <CurrencyEuroIcon className={className} />}
      {icon === 'calendar' && <CalendarIcon className={className} />}
      {icon === 'clock' && <ClockIcon className={className} />}
      {icon === 'information-circle' && (
        <InformationCircleIcon className={className} />
      )}
      {icon === 'server-stack' && <ServerStackIcon className={className} />}
      {icon === 'mobile' && <DevicePhoneMobileIcon className={className} />}
      {icon === 'swatch' && <SwatchIcon className={className} />}
      {icon === 'rocket-launch' && <RocketLaunchIcon className={className} />}
      {icon === 'data-science' && (
        <PresentationChartLineIcon className={className} />
      )}
      {icon === 'ecommerce' && <ShoppingCartIcon className={className} />}
      {icon === 'arrowLeft' && (
        <ChevronLeftIcon className={className} strokeWidth={strokeWidth} />
      )}
      {icon === 'laptopCheck' && <LaptopCheckIcon className={className} />}
      {icon === 'fileRead' && <FileReadIcon className={className} />}
      {icon === 'network' && <NetworkIcon className={className} />}
      {icon === 'acelerated-learning' && (
        <AceleratedLearningIcon className={className} />
      )}
      {icon === 'graduate' && <AcademicCapIcon className={className} />}
      {icon === 'fileCode' && <FileCodeIcon className={className} />}
      {icon === 'coinIcon' && <CoinsIcon className={className} />}
      {icon === 'close' && (<XMarkIcon className={className} />)}
    </>
  )
}
