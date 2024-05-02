'use client'
import NavBar from '@/components/NavBar'
import useLanguage from '@/hooks/useLanguage'

export default function SecureData () {
  const { I18N } = useLanguage()
  return (
    <>
      <NavBar dark />

      <div className='wrapper legal-text pb-10'>
        <h1 className='text-[60px]/[45px] sm:text-[80px]/[65px] font-bold tracking-tight text-gray-900 mt-16'>
          {I18N.misc.cookie.data.title}
        </h1>

        <h2 className='text-[25px]/[28px] sm:text-[30px]/[34px] mt-12 mb-6'>
          {I18N.misc.cookie.data.intro}
        </h2>

        {I18N.misc.cookie.data.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.who.title}</h3>
        <ul style={{ listStyleType: 'circle', marginLeft: '50px' }}>
          {I18N.misc.cookie.data.who.list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p>{I18N.misc.cookie.data.who.note}</p>

        <h3>{I18N.misc.cookie.data.purposes.title}</h3>
        {I18N.misc.cookie.data.purposes.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.why.title}</h3>
        <p>{I18N.misc.cookie.data.why.paragraph}</p>

        <h3>{I18N.misc.cookie.data.recipients.title}</h3>
        {I18N.misc.cookie.data.recipients.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.protection.title}</h3>
        {I18N.misc.cookie.data.protection.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.international.title}</h3>
        {I18N.misc.cookie.data.international.paragraphs.map(
          (paragraph, index) => (
            <p key={index}>{paragraph}</p>
          )
        )}

        <h3>{I18N.misc.cookie.data.retention.title}</h3>
        <p>{I18N.misc.cookie.data.retention.paragraph}</p>

        <h3>{I18N.misc.cookie.data.rights.title}</h3>
        {I18N.misc.cookie.data.rights.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.withdraw.title}</h3>
        {I18N.misc.cookie.data.withdraw.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.complaints.title}</h3>
        {I18N.misc.cookie.data.complaints.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <ul style={{ listStyleType: 'circle', marginLeft: '50px' }}>
          {I18N.misc.cookie.data.complaints.list.map((item, index) => (
            <li key={index}>
              <p>{item}</p>
            </li>
          ))}
        </ul>
        <p>{I18N.misc.cookie.data.complaints.note}</p>

        <h3>{I18N.misc.cookie.data.profiling.title}</h3>
        {I18N.misc.cookie.data.profiling.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h3>{I18N.misc.cookie.data.other.title}</h3>
        <p>{I18N.misc.cookie.data.other.paragraph}</p>
      </div>
    </>
  )
}
