export function classNames (...classes) {
  return classes.filter(Boolean).join(' ')
}

export function capitalize (str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function shuffle () {
  let currentIndex = this.length
  let temporaryValue, randomIndex

  // While there remain elements to shuffle
  while (currentIndex !== 0) {
    // Pick a remaining element
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex -= 1

    // Swap it with the current element
    temporaryValue = this[currentIndex]
    this[currentIndex] = this[randomIndex]
    this[randomIndex] = temporaryValue
  }

  return this
}

export function checkPage (current) {
  const learnOptions = ['learn', 'cursos']
  const talentOptions = ['talent', 'kit-digital', 'asesor-digital']
  const edtechOptions = ['edtech']

  if (typeof window !== 'undefined') {
    if (learnOptions.some(o => current?.slice(1).includes(o))) {
      localStorage.option = 'learn'
      return 'learn'
    } else if (talentOptions.some(o => current?.slice(1).includes(o))) {
      localStorage.option = 'talent'
      return 'talent'
    } else if (edtechOptions.some(o => current?.slice(1).includes(o))) {
      localStorage.option = 'edtech'
      return 'edtech'
    } else {
      return localStorage.option || 'learn'
    }
  } else {
    return 'learn'
  }
}

export const checkLogo = (page) => {
  switch (page) {
    case 'learn':
      return '/landing_images/academy_title.svg'
    case 'talent':
      return '/landing_images/reboot_talent_title.svg'
    case 'edtech':
      return '/landing_images/edTech_title.svg'
  }
}
