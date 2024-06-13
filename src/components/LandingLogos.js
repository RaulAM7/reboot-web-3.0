'use client'
import { useRouter } from 'next/navigation'

import RebootAcademy from './RebootAcademy'
import RebootEdtech from './RebootEdtech'
import RebootLogo from './RebootLogo'
import RebootTalent from './RebootTalent'

const LandingLogos = ({ width, height, view, id }) => {
  const router = useRouter()

  const redirectUser = (endpoint) => {
    router.push(endpoint)
  }

  return (
    <svg width={width} height={height} viewBox={view} fill="none" xmlns="http://www.w3.org/2000/svg" version="1.1">
      <g clipPath={`url(#clip0_758_1660)-${id}`}>
        <path d="M580.323 336L551.482 337.222L566.961 361.589L580.323 336ZM459.688 477.813L462.024 478.705H462.024L459.688 477.813ZM559.907 346.01C513.471 378.211 477.642 423.781 457.352 476.922L462.024 478.705C481.953 426.508 517.146 381.747 562.756 350.119L559.907 346.01ZM457.352 476.922C434.353 537.16 432.716 603.474 452.714 664.775L457.467 663.225C437.824 603.011 439.432 537.874 462.024 478.705L457.352 476.922Z" fill={`url(#paint1_linear_758_1660-${id})`} />
        <path d="M999.141 649.494L1018.68 628.244L990.508 621.948L999.141 649.494ZM984.216 463.638L986.498 462.617L984.216 463.638ZM1006.51 627.982C1016.62 572.278 1009.75 514.622 986.498 462.617L981.934 464.658C1004.77 515.74 1011.52 572.373 1001.59 627.089L1006.51 627.982ZM986.498 462.617C960.149 403.68 914.365 355.576 856.801 326.348L854.538 330.807C911.08 359.516 956.052 406.767 981.934 464.658L986.498 462.617Z" fill={`url(#paint2_linear_758_1660-${id})`} />
        <path d="M549.127 799.351L560.465 825.899L577.787 802.806L549.127 799.351ZM724.686 862.155L724.678 864.655L724.686 862.155ZM565.708 814.911C612.329 847.031 667.713 864.469 724.678 864.655L724.694 859.655C668.74 859.472 614.338 842.344 568.545 810.794L565.708 814.911ZM724.678 864.655C789.236 864.866 851.91 842.907 902.219 802.449L899.086 798.553C849.669 838.293 788.107 859.862 724.694 859.655L724.678 864.655Z" fill={`url(#paint3_linear_758_1660-${id})`} />
        <RebootAcademy fn={redirectUser} />
        <RebootTalent fn={redirectUser} />
        <RebootEdtech fn={redirectUser} />
        <RebootLogo />
      </g>
      <defs>
        {/* <pattern id="pattern0_758_1660" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#image0_758_1660" transform="scale(0.00060024 0.00040016)" />
        </pattern> */}
        <radialGradient id={`paint0_radial_758_1660-${id}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1575.73 950.725) rotate(90) scale(784.962 1278.76)">
          <stop stopColor="#877EF3" />
          <stop offset="1" stopColor="#23EAC6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`paint1_linear_758_1660-${id}`} x1="451.598" y1="654.997" x2="549.913" y2="354.973" gradientUnits="userSpaceOnUse">
          <stop />
          <stop offset="1" stopColor="#36E0D6" />
        </linearGradient>
        <linearGradient id={`paint2_linear_758_1660-${id}`} x1="864.517" y1="332.477" x2="1007.38" y2="614.453" gradientUnits="userSpaceOnUse">
          <stop />
          <stop offset="1" stopColor="#36E0D6" />
        </linearGradient>
        <linearGradient id={`paint3_linear_758_1660-${id}`} x1="893.461" y1="806.963" x2="577.681" y2="821.272" gradientUnits="userSpaceOnUse">
          <stop />
          <stop offset="1" stopColor="#36E0D6" />
        </linearGradient>
        <clipPath id={`clip0_758_1660-${id}`}>
          <rect width="1440" height="1024" fill="white" transform="translate(0.969727)" />
        </clipPath>
      </defs>
    </svg>

  )
}

export default LandingLogos
